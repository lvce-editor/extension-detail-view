const fileScheme = /^file:/

export const test = async ({ page, expect }) => {
  await expect(page.locator('.Main')).toBeVisible()
  await page.evaluate(async () => {
    const { executeCommand } = await import(document.querySelector('script[src*="rendererProcessMain"]').src)
    await executeCommand('Main.openUri', 'extension-detail:///builtin.prettier')
  })

  await page.getByText('Features', { exact: true }).click()
  await page.getByText('Json Validation', { exact: true }).first().click()
  const schema = page.getByRole('link', { name: './schemas/package.schema.json', exact: true })
  await expect(schema).toHaveAttribute('href', fileScheme)
  await schema.click()
  await expect(page.locator('.MainTab.MainTabSelected[title$="/schemas/package.schema.json"]')).toHaveText('package.schema.json')
}
