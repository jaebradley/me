import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './tests/e2e',
    retries: 2,
    reporter: 'list',
    use: {
        baseURL: process.env.SITE_URL ?? 'https://jae.software',
        trace: 'retain-on-failure',
    },
});