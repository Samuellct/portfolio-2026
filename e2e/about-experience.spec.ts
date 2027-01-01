import { expect, test } from '@playwright/test'
import { experiences } from '../src/lib/experience'

// Counts follow the `visible` flags, so hiding an entry never breaks the suite
const shown = experiences.filter((e) => e.visible !== false)
const hidden = experiences.filter((e) => e.visible === false)
const INTERNSHIPS = 2
// job cards, internship cards, then the disclosure
const BLOCKS = shown.filter((e) => e.level === 1).length + INTERNSHIPS + 1

test('About experience: hidden entries are absent from the served page', async ({ request }) => {
  for (const locale of ['fr', 'en'] as const) {
    const html = await (await request.get(`/${locale}/about`)).text()
    for (const entry of shown) expect(html).toContain(`data-experience="${entry.id}"`)
    for (const entry of hidden) {
      expect(html).not.toContain(`data-experience="${entry.id}"`)
      expect(html).not.toContain(entry.organisation)
    }
  }
})

// V6-ABT-05, V6-ABT-06: the other work experience opens from the keyboard,
// keeps the focus and never hides what the section already revealed.
test('About experience: the disclosure opens from the keyboard', async ({ page }) => {
  await page.goto('/fr/about')
  const section = page.locator('#about-experience')
  const others = section.locator('details li')
  await expect(others.first()).toBeHidden()

  const summary = section.locator('summary')
  await summary.focus()
  await page.keyboard.press('Enter')

  await expect(section.locator('details')).toHaveAttribute('open', '')
  await expect(others).toHaveCount(shown.filter((e) => e.level === 2).length)
  await expect(others.first()).toBeVisible()
  await expect(summary).toBeFocused()
  // Opening plays the section: every card is shown at its final state
  for (const card of await section.locator('[data-experience]').all()) {
    await expect(card).toHaveCSS('opacity', '1')
  }
})

// V7-ABT-01: on desktop, the start of the experience pin shows the heading
// alone; no block below it may show before the cards do.
test('About experience: no block shows alone at the start of the pin', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'pins only run on desktop')
  await page.goto('/fr/about', { waitUntil: 'networkidle' })
  const section = page.locator('#about-experience')
  // cards and the disclosure (its own lines are folded away while closed)
  const opacities = () =>
    section.locator('[data-experience]:not(li), summary').evaluateAll((nodes) =>
      nodes.map((el) => {
        let opacity = 1
        for (let a: Element | null = el; a; a = a.parentElement) opacity *= Number(getComputedStyle(a).opacity)
        return Math.round(opacity * 100) / 100
      }),
    )
  const top = await section.evaluate((el) => Math.round(el.getBoundingClientRect().top + window.scrollY))
  await page.evaluate((y) => window.scrollTo(0, y), top)
  await expect.poll(() => section.evaluate((el) => Math.round(el.getBoundingClientRect().top))).toBe(0)
  await page.waitForTimeout(300)
  const atStart = await opacities()
  expect(atStart).toHaveLength(BLOCKS)
  expect(atStart).toEqual(Array(BLOCKS).fill(0))

  // once played, everything is shown
  await page.evaluate((y) => window.scrollTo(0, y), top + 1400)
  await expect.poll(opacities).toEqual(Array(BLOCKS).fill(1))
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('About experience: the disclosure shows and opens', async ({ page }) => {
    await page.goto('/fr/about')
    const details = page.locator('#about-experience details')
    await expect(details).toHaveCSS('opacity', '1')
    await details.locator('summary').click()
    await expect(details.locator('li').first()).toBeVisible()
  })
})
