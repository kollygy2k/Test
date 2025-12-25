import { expect, test } from '@playwright/test'


test('test login funtionality', async ({ page }) => {
    await page.goto('https://dev.indigoemr.com/')
    await expect(page).toHaveTitle('Indigo')
    await page.getByPlaceholder('johndoe@gmail.com').fill('kollygy2k@gmail.com')
    await page.getByPlaceholder('********').fill('kholar')
    await page.getByRole('button', { name: 'Login' }).click()
    await expect(page).toHaveURL('https://dev.indigoemr.com/select-branch')
    await page.waitForTimeout(7000)

})  