import { expect, test } from '@playwright/test';
import { PORTS, TEST_PASSWORD, TEST_SESSION_SECRET } from '../playwright.config';

const settingsOrigin = `http://localhost:${PORTS.settings}`;
const allOrigin = `http://localhost:${PORTS.all}`;
const openOrigin = `http://localhost:${PORTS.open}`;

test.describe('sync endpoint', () => {
	test('anonymous callers cannot start a sync, even with no password (#505)', async ({
		request
	}) => {
		// JSON like the Docker worker: a form-shaped, Origin-less POST is already rejected
		// by SvelteKit's CSRF guard, which would hide whether the handler itself refuses.
		const json = { headers: { 'content-type': 'application/json' }, data: '{}' };
		expect((await request.post(`${openOrigin}/api/sync`, json)).status()).toBe(401);
		expect((await request.post(`${openOrigin}/api/sync?full=1`, json)).status()).toBe(401);
	});

	test('the worker secret still reaches the sync', async ({ request }) => {
		// No API key is configured, so authorising is all this can prove; it fails before any request.
		const res = await request.post(`${openOrigin}/api/sync`, {
			headers: { 'x-worker-secret': TEST_SESSION_SECRET, 'content-type': 'application/json' },
			data: '{}'
		});
		expect(res.status()).toBe(400);
		expect((await res.json()).error).toMatch(/THECRAG_API_KEY/);
	});
});

test.describe('AUTH_SCOPE=settings', () => {
	test('settings redirects to login; dashboard is public but not customisable', async ({
		page
	}) => {
		await page.goto(`${settingsOrigin}/settings`);
		await expect(page).toHaveURL(/\/login\?next=%2Fsettings/);
		await page.goto(`${settingsOrigin}/`);
		await expect(page.getByText('Customize dashboard')).toHaveCount(0);
		await expect(page.getByRole('button', { name: 'Log out' })).toHaveCount(0);
	});

	test('percent-encoded settings paths still redirect to login', async ({ request }) => {
		for (const p of ['/%73ettings/export', '/%73ettings/import-status', '/%73ettings']) {
			const res = await request.get(`${settingsOrigin}${p}`, { maxRedirects: 0 });
			expect(res.status(), p).toBeGreaterThanOrEqual(300);
			expect(res.status(), p).toBeLessThan(400);
			expect(res.headers()['location'], p).toMatch(/\/login/);
		}
	});

	test('import progress counts need a session, then return JSON', async ({ page, request }) => {
		const anon = await request.get(`${settingsOrigin}/settings/import-status`, {
			maxRedirects: 0
		});
		expect(anon.status()).toBeGreaterThanOrEqual(300);
		expect(anon.status()).toBeLessThan(400);
		expect(anon.headers()['location']).toMatch(/\/login/);

		await page.goto(`${settingsOrigin}/login?next=/settings`);
		await page.getByPlaceholder('Password').fill(TEST_PASSWORD);
		await page.getByRole('button', { name: 'Unlock' }).click();
		await expect(page).toHaveURL(`${settingsOrigin}/settings`);
		const res = await page.request.get(`${settingsOrigin}/settings/import-status`);
		expect(res.ok()).toBe(true);
		expect(res.headers()['cache-control']).toContain('no-store');
		const body = await res.json();
		expect(typeof body.serverNow).toBe('number');
		expect(typeof body.routeHistory.running).toBe('boolean');
		expect(typeof body.weatherImport.running).toBe('boolean');
	});

	test('login shows the header log-out button, which signs out', async ({ page }) => {
		await page.goto(`${settingsOrigin}/login?next=/settings`);
		await page.getByPlaceholder('Password').fill(TEST_PASSWORD);
		await page.getByRole('button', { name: 'Unlock' }).click();
		await expect(page).toHaveURL(`${settingsOrigin}/settings`);
		await page.locator('header').getByRole('button', { name: 'Log out' }).click();
		await expect(page).toHaveURL(/\/login/);
		await page.goto(`${settingsOrigin}/settings`);
		await expect(page).toHaveURL(/\/login/);
	});

	test('visitors can read goals but not create or change them', async ({ page, request }) => {
		await page.goto(`${settingsOrigin}/goals`);
		await expect(page.getByRole('heading', { name: 'Goals', exact: true })).toBeVisible();
		await expect(page.getByRole('heading', { name: 'Add goal' })).toHaveCount(0);
		await expect(page.getByRole('button', { name: 'Delete' })).toHaveCount(0);

		// Posting straight to the action is refused too.
		const res = await request.post(`${settingsOrigin}/goals?/create`, {
			headers: { origin: settingsOrigin, accept: 'application/json' },
			multipart: { kind: 'custom', title: 'Sneaky goal' }
		});
		expect(await res.text()).toContain('Log in to change goals');
		await page.reload();
		await expect(page.getByText('Sneaky goal')).toHaveCount(0);
	});
});

test.describe('AUTH_SCOPE=all', () => {
	test('everything is gated and search engines are always blocked', async ({ page, request }) => {
		await page.goto(`${allOrigin}/`);
		await expect(page).toHaveURL(/\/login/);
		await expect(page.locator('meta[property="og:title"]')).toHaveCount(0);
		const robots = await request.get(`${allOrigin}/robots.txt`);
		expect(await robots.text()).toBe('User-agent: *\nDisallow: /\n');
		expect(robots.headers()['x-robots-tag']).toBe('noindex, nofollow');
	});
});
