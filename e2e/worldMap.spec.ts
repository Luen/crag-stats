import Database from 'better-sqlite3';
import { expect, test } from '@playwright/test';
import { expectAxeClean } from './axe';

// Exercise the interactive canvas on CI runners without a dedicated GPU.
test.use({ launchOptions: { args: ['--enable-unsafe-swiftshader'] } });
test(`world map and exact logbook links`, async ({ page }) => {
	const db = new Database('e2e/.tmp/open.sqlite');
	const ids: number[] = [];
	const remote: string[] = [];
	const workerUrls: string[] = [];
	page.on('worker', (worker) => workerUrls.push(worker.url()));
	const violations: string[] = [];
	page.on('console', (message) => {
		if (message.type() === 'error' && message.text().includes('Content Security Policy'))
			violations.push(message.text());
	});
	page.on('request', (r) => {
		if (!new URL(r.url()).hostname.match(/^(localhost|127\.0\.0\.1)$/)) remote.push(r.url());
	});
	try {
		for (const [i, lon] of [179, -179, 10, 10.1].entries()) {
			const id = Number(
				db
					.prepare(
						`INSERT INTO routes (provider,external_id,name,crag_name,area_external_id,gear_style,country,lat,lon,updated_at) VALUES ('thecrag',?,?,?,?,?,'Test',10,?,'2026-10-30')`
					)
					.run(
						`world-${i}`,
						`World route ${i}`,
						'World same name',
						`world-area-${i}`,
						i >= 2 ? 'Trad' : 'Sport',
						lon
					).lastInsertRowid
			);
			ids.push(id);
			for (let n = 0; n < (i === 0 ? 52 : 1); n++)
				db.prepare(
					`INSERT INTO ascents (provider,external_id,route_id,ascent_date,is_send,updated_at) VALUES ('thecrag',?,?, '2026-09-01',1,'2026-10-30')`
				).run(`world-${i}-${n}`, id);
		}
		await page.goto('/sectors?from=2026-09-01&to=2026-09-01');
		await expect(page).toHaveURL('/map?from=2026-09-01&to=2026-09-01#sectors');
		await expect(page.locator('#side-nav a[href="/sectors"]')).toHaveCount(0);
		await expect(
			page.locator('#sectors').getByRole('button', { name: /World same name/ })
		).toBeVisible();
		await page
			.locator('#sectors')
			.getByRole('button', { name: /World same name/ })
			.click();
		await expect(page.locator('#sectors .sectors')).toBeVisible();
		const map = page.getByRole('group', { name: 'Worldwide climbing places' });
		const canvas = map.locator('canvas.maplibregl-canvas');
		await expect(canvas).toBeVisible();
		await expect(page.getByRole('heading', { name: 'Climbing around the world' })).toBeVisible();
		await expect(page.getByRole('table')).toContainText('World same name');
		const display = page.getByRole('group', { name: 'Map display' });
		const places = display.getByRole('button', { name: 'Places', exact: true });
		const heatmap = display.getByRole('button', { name: 'Heatmap', exact: true });
		await expect(places).toHaveAttribute('aria-pressed', 'true');
		await expect(heatmap).toHaveAttribute('aria-pressed', 'false');

		const cluster = map.getByRole('button', { name: '2 places · 2 ascents' });
		await expect(cluster).toBeVisible();
		await cluster.focus();
		await page.keyboard.press('Enter');
		const selection = page.getByRole('region', { name: 'Selected map places' });
		await expect(selection.getByRole('link')).toHaveCount(2);
		await selection.getByRole('button', { name: 'Zoom to these places' }).click();
		await expect(selection).toHaveCount(0);
		await page.getByRole('button', { name: 'Pan east' }).click();
		await page.getByRole('button', { name: 'Fit places' }).click();

		for (const width of [1440, 390]) {
			await page.setViewportSize({ width, height: 1000 });
			await page.getByRole('button', { name: 'Fit places' }).click();
			await expect(cluster).toBeVisible();
			expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
				true
			);
			await expectAxeClean(page, { include: ['main'] });
		}

		const markerPosition = () => cluster.evaluate((el) => [el.style.left, el.style.top]);
		const before = await markerPosition();
		await canvas.evaluate((el) => el.setAttribute('data-instance', 'original'));
		await heatmap.focus();
		await page.keyboard.press('Space');
		await expect(heatmap).toBeFocused();
		await expect(heatmap).toHaveAttribute('aria-pressed', 'true');
		await expect(places).toHaveAttribute('aria-pressed', 'false');
		await expect(canvas).toHaveAttribute('data-instance', 'original');
		await expect(map.locator('.marker')).toHaveCount(0);
		await expect
			.poll(async () => {
				const screenshot = [...(await canvas.screenshot())];
				return page.evaluate(async (bytes) => {
					const image = await createImageBitmap(new Blob([Uint8Array.from(bytes)]));
					const sample = document.createElement('canvas');
					sample.width = image.width;
					sample.height = image.height;
					const context = sample.getContext('2d')!;
					context.drawImage(image, 0, 0);
					const { data } = context.getImageData(0, 0, image.width, image.height);
					let colouredPixels = 0;
					for (let i = 0; i < data.length; i += 4) {
						// The Natural Earth basemap uses neutral colours in both themes.
						const [red, green, blue] = [data[i], data[i + 1], data[i + 2]];
						if (Math.max(red, green, blue) - Math.min(red, green, blue) > 45) colouredPixels++;
					}
					image.close();
					return colouredPixels;
				}, screenshot);
			})
			.toBeGreaterThan(80);
		await expectAxeClean(page, { include: ['main'] });

		await places.click();
		await expect(places).toHaveAttribute('aria-pressed', 'true');
		await expect(cluster).toBeVisible();
		await expect.poll(markerPosition).toEqual(before);
		await heatmap.click();
		await page.locator('select[name="style"]').selectOption('Sport');
		await page.getByRole('button', { name: 'Apply filters', exact: true }).click();
		await expect(page).toHaveURL(/style=Sport/);
		await expect(heatmap).toHaveAttribute('aria-pressed', 'true');
		await expect(canvas).toHaveAttribute('data-instance', 'original');
		await expect(page.getByRole('table').locator('tbody tr')).toHaveCount(2);
		await places.click();
		await expect(map.getByRole('button', { name: /52 ascents/ })).toBeVisible();
		await expect(cluster).toHaveCount(0);
		await expect(page.locator('.maplibregl-canvas')).toHaveCount(1);
		expect(
			workerUrls.some(
				(url) =>
					new URL(url).origin === new URL(page.url()).origin && url.includes('maplibre-gl-worker')
			)
		).toBe(true);
		expect(violations).toEqual([]);
		const row = page.getByRole('row').filter({ hasText: '52' });
		await row.getByRole('link').click();
		await expect(page).toHaveURL(/place=/);
		await expect(page.locator('.head')).toContainText('52 ascents');
		await page.getByRole('link', { name: 'Grade', exact: true }).click();
		await expect(page).toHaveURL(/place=/);
		await page.getByRole('link', { name: /Next/ }).click();
		await expect(page.locator('tbody tr')).toHaveCount(2);
		await page.getByRole('button', { name: 'Apply filters', exact: true }).click();
		await expect(page).toHaveURL(/place=/);
		expect(remote).toEqual([]);

		await page.addInitScript(() => {
			Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', { value: () => null });
		});
		await page.goto('/map?from=2026-09-01&to=2026-09-01');
		await expect(
			page.getByText('The interactive map is unavailable.', { exact: false })
		).toBeVisible();
		await expect(page.getByRole('table').getByRole('link').first()).toBeVisible();
	} finally {
		for (const id of ids) {
			db.prepare('DELETE FROM ascents WHERE route_id=?').run(id);
			db.prepare('DELETE FROM routes WHERE id=?').run(id);
		}
		db.close();
	}
});
