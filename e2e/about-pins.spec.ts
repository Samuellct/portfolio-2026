import { expect, test, type Page } from '@playwright/test'

// What happens around the About pins (desktop only): the navigation bar, the
// keyboard and the mouse, while a section is pinned and when its pin goes.
const SECTIONS = ['about-experience', 'about-stack', 'about-education', 'about-interests']

test.beforeEach(({}, info) => {
  test.skip(info.project.name !== 'desktop', 'pins only run on desktop')
  test.setTimeout(120_000)
})

const isPinned = (page: Page, id: string) =>
  page.evaluate((s) => !!document.getElementById(s)?.parentElement?.classList.contains('pin-spacer'), id)

test('About pins: the bar stays folded when a played pin goes', async ({ page }) => {
  await page.goto('/fr/about', { waitUntil: 'networkidle' })
  await page.mouse.move(720, 450)
  // the menu button only shows on desktop while the bar is folded
  await page.evaluate(() => {
    const button = document.querySelector('button[data-shown]')!
    const seen = ((window as unknown as { shown: string[] }).shown = [] as string[])
    new MutationObserver(() => seen.push(button.getAttribute('data-shown')!)).observe(button, {
      attributeFilter: ['data-shown'],
    })
  })
  for (let i = 0; i < 160 && (await isPinned(page, SECTIONS[3])); i++) {
    await page.mouse.wheel(0, 100)
    await page.waitForTimeout(100)
  }
  await page.waitForTimeout(1500)
  for (const id of SECTIONS) expect(await isPinned(page, id), `${id} is released`).toBe(false)
  const shown = () => page.evaluate(() => (window as unknown as { shown: string[] }).shown)
  expect(await shown(), 'folds once, never comes back on the way down').toEqual(['true'])

  await page.mouse.wheel(0, -100)
  await expect.poll(shown, 'comes back on the first scroll up').toEqual(['true', 'false'])
})
