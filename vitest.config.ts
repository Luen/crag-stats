import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
	resolve: {
		alias: {
			'#lib': path.join(root, 'src/lib'),
			'#lib/': path.join(root, 'src/lib/'),
			'$app/env/private': path.join(root, 'src/lib/server/testEnvPrivate.ts')
		}
	},
	test: {
		name: 'crag-stats',
		environment: 'node',
		include: ['src/**/*.{test,spec}.ts'],
		// Each test file gets its own in-memory SQLite (#lib/server/db opens DATABASE_PATH on
		// import). Parallel workers sharing one WAL file failed with "disk I/O error" (#57).
		// UPDATE_CHECK=off keeps layout loads from calling the GitHub releases API.
		env: { DATABASE_PATH: ':memory:', UPDATE_CHECK: 'off' },
		reporters: ['default']
	}
});
