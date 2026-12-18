import { defineConfig, devices } from '@playwright/test';
import { randomBytes } from 'node:crypto';

/**
 * E2E against the production build (`pnpm build` first). Three servers cover the auth modes:
 * open (no password), AUTH_SCOPE=settings and AUTH_SCOPE=all. Each gets its own throwaway
 * SQLite file under e2e/.tmp; the open server is seeded from samples/ by the `setup` project.
 */
export const PORTS = { open: 4301, settings: 4302, all: 4303 } as const;
// Share one generated value with web servers and test workers, which reload this config.
export const TEST_PASSWORD = (process.env.CRAG_STATS_E2E_PASSWORD ||=
	randomBytes(24).toString('hex'));
const sessionSecret = (process.env.CRAG_STATS_E2E_SESSION_SECRET ||=
	randomBytes(32).toString('hex'));
// Shared with workers so the sync endpoint's worker-secret path can be exercised.
export const TEST_SESSION_SECRET = sessionSecret;
// Bearer token for POST /api/logbook/csv, generated so no credential-shaped literal is committed.
export const TEST_CSV_TOKEN = (process.env.CRAG_STATS_E2E_CSV_TOKEN ||=
	randomBytes(24).toString('hex'));

const server = (name: keyof typeof PORTS, env: Record<string, string>) => ({
	// Reset this named throwaway DB before importing the same server entry as Docker (#350).
	command: `node scripts/e2e-server.mjs ${name}`,
	port: PORTS[name],
	reuseExistingServer: false,
	timeout: 60_000,
	env: {
		PORT: String(PORTS[name]),
		HOST: '127.0.0.1',
		DATABASE_PATH: `e2e/.tmp/${name}.sqlite`,
		SESSION_SECRET: sessionSecret,
		THECRAG_API_KEY: '',
		// Never sync with theCrag from tests, even when a placeholder API key is set.
		SYNC_CRON: 'off',
		// Keep browser runs offline: no GitHub release check from the sidebar.
		UPDATE_CHECK: 'off',
		TZ: 'Australia/Brisbane',
		APP_PASSWORD: '',
		...env
	}
});

export default defineConfig({
	testDir: 'e2e',
	fullyParallel: false,
	workers: 1,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 1 : 0,
	reporter: process.env.CI ? [['github'], ['list'], ['blob']] : 'list',
	use: {
		baseURL: `http://localhost:${PORTS.open}`,
		trace: 'retain-on-failure'
	},
	webServer: [
		server('open', {}),
		server('settings', {
			APP_PASSWORD: TEST_PASSWORD,
			AUTH_SCOPE: 'settings',
			// Cooldown UI needs import on; tests seed state, abort theCrag hosts, and
			// never click Check once enabled (no profile login is seeded, so a run would refuse).
			// SYNC_CRON=off keeps this placeholder key from triggering a boot-time logbook sync.
			ROUTE_DATA_IMPORT: 'true',
			WEATHER_IMPORT: 'true',
			// Generated so source scanners never see a committed credential-shaped literal.
			THECRAG_API_KEY: `synthetic-${randomBytes(8).toString('hex')}`
		}),
		// Also covers the explicit ORIGIN override path.
		server('all', {
			APP_PASSWORD: TEST_PASSWORD,
			AUTH_SCOPE: 'all',
			ORIGIN: `http://localhost:${PORTS.all}`,
			// Proves the CSV endpoint keeps its own token auth when the whole UI is gated.
			CSV_INGEST_TOKEN: TEST_CSV_TOKEN
		})
	],
	projects: [
		{ name: 'setup', testMatch: /seed\.setup\.ts/ },
		{
			name: 'chromium',
			use: { ...devices['Desktop Chrome'] },
			dependencies: ['setup']
		}
	]
});
