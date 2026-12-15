import { test, expect } from '@playwright/test';

test('home page loads, renders, and is styled', async ({ page }) => {
    const failures: string[] = [];
    page.on('response', (response) => {
        if (response.status() >= 400) {
            failures.push(`${response.status()} ${response.url()}`);
        }
    });

    const response = await page.goto('/', { waitUntil: 'load' });

    expect(response?.status()).toBe(200);
    expect(response?.headers()['x-content-type-options']).toBe('nosniff');

    await expect(page).toHaveTitle(/Jae Bradley/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    // global.css sets body margin to 0; the UA default is 8px. If the hashed
    // stylesheet under /_astro/ 404s, this fails even though / returns 200.
    await expect(page.locator('body')).toHaveCSS('margin', '0px');

    expect(failures).toEqual([]);
});

test('social preview image resolves', async ({ page, request }) => {
    await page.goto('/');

    const openGraphImage = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(openGraphImage).toBeTruthy();
    expect(openGraphImage!.startsWith(process.env.SITE_URL ?? 'https://jae.software')).toBe(true);

    const response = await request.get(openGraphImage!);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('image/png');
});