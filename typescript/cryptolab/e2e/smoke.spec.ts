import { expect, test } from '@playwright/test';

test('deep-links to a classical experiment and performs AES-GCM', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/labs/classical');
  await expect(page.getByRole('heading', { name: 'Classical cryptography' })).toBeVisible();
  await page.getByRole('tab', { name: 'AES-256-GCM' }).click();
  await page.getByRole('button', { name: /encrypt & decrypt/i }).click();
  await expect(page.getByText('Verified')).toBeVisible();
  await expect(page.getByText(/Decrypted Transfer \$250\.00/)).toBeVisible();
  expect(errors).toEqual([]);
});

test('opens mobile navigation and enters the PQC lab', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'mobile-only navigation check');
  await page.goto('/');
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page.getByRole('button', { name: /Post-Quantum.*Lab 02/i }).click();
  await expect(page).toHaveURL(/\/labs\/pqc$/);
  await expect(page.getByRole('heading', { name: 'Post-quantum cryptography' })).toBeVisible();
});
