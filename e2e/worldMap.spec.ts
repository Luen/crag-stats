import Database from 'better-sqlite3';
import { expect, test } from '@playwright/test';
import { expectAxeClean } from './axe';
test(`world map and exact logbook links`, async ({ page }) => {
	const db = new Database('e2e/.tmp/open.sqlite');
	const ids: number[] = [];
	const remote: string[] = [];
	page.on('request', (r) => {
		if (!new URL(r.url()).hostname.match(/^(localhost|127\.0\.0\.1)$/)) remote.push(r.url());
	});
	try {
		for (const [i, lon] of [179, -179, 10].entries()) {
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
						i === 2 ? 'Trad' : 'Sport',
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
		await expect(page.locator('.world-map .land')).toHaveAttribute('d', /^M.+L/);
		await expect(page.getByRole('heading', { name: 'Climbing around the world' })).toBeVisible();
		await expect(page.getByRole('table')).toContainText('World same name');
		await expect(page.getByRole('group', { name: 'Worldwide climbing places' })).toBeVisible();
		const heatmap = page.getByRole('button', { name: 'Heatmap', exact: true });
		await expect(heatmap).toHaveAttribute('aria-pressed', 'false');
		await expect(page.locator('.marker.glow').first()).toBeVisible();
		await expect(page.locator('.marker.glow').first()).not.toHaveCSS('box-shadow', 'none');
		await page.locator('.marker').first().focus();
		await expect(page.locator('.marker').first()).toBeFocused();
		await page.keyboard.press('Enter');
		await expect(page.getByRole('region', { name: 'Selected map places' })).toBeVisible();
		await page.getByRole('button', { name: 'Zoom in', exact: true }).click();
		await page.getByRole('button', { name: 'Pan east' }).click();
		await page.getByRole('button', { name: 'Fit places' }).click();
		for (const width of [1440, 390]) {
			await page.setViewportSize({ width, height: 1000 });
			expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
				true
			);
			await expectAxeClean(page, { include: ['main'] });
		}
		const outline = page.locator('.world-map svg');
		const viewBox = (await outline.getAttribute('viewBox'))!;
		await heatmap.focus();
		await page.keyboard.press('Space');
		await expect(heatmap).toBeFocused();
		await expect(heatmap).toHaveAttribute('aria-pressed', 'true');
		await expect(outline).toHaveAttribute('viewBox', viewBox);
		await expect(page.locator('.marker')).toHaveCount(0);
		const hotspots = page.locator('.hotspot');
		await expect(hotspots).toHaveCount(3);
		await expect(hotspots.first()).not.toHaveCSS('background-image', 'none');
		const [strongest, , weakest] = await hotspots.evaluateAll((spots) =>
			spots.map((spot) => Number(getComputedStyle(spot).opacity))
		);
		expect(strongest).toBeGreaterThan(weakest);
		await expect(page.getByRole('table')).toContainText('52');
		await expectAxeClean(page, { include: ['main'] });
		await page.getByRole('button', { name: 'Zoom in', exact: true }).click();
		await expect(outline).not.toHaveAttribute('viewBox', viewBox);
		await heatmap.click();
		await expect(heatmap).toHaveAttribute('aria-pressed', 'false');
		await page.getByRole('button', { name: 'Fit places' }).click();
		await expect(page.locator('.marker').first()).toBeVisible();
		await heatmap.click();
		await page.locator('select[name="style"]').selectOption('Sport');
		await page.getByRole('button', { name: 'Apply filters', exact: true }).click();
		await expect(page).toHaveURL(/style=Sport/);
		await expect(heatmap).toHaveAttribute('aria-pressed', 'true');
		await expect(page.getByRole('table').locator('tbody tr')).toHaveCount(2);
		await expect(hotspots).toHaveCount(2);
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
	} finally {
		for (const id of ids) {
			db.prepare('DELETE FROM ascents WHERE route_id=?').run(id);
			db.prepare('DELETE FROM routes WHERE id=?').run(id);
		}
		db.close();
	}
});
