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

/** Viewport box and effective opacity (product over the ancestors). */
const look = (page: Page, selector: string) =>
  page.locator(selector).first().evaluate((el) => {
    let opacity = 1
    for (let a: Element | null = el; a; a = a.parentElement) opacity *= Number(getComputedStyle(a).opacity)
    const { top, bottom, left, width, height } = el.getBoundingClientRect()
    return { top, bottom, left, width, height, opacity, inView: top >= 0 && bottom <= window.innerHeight }
  })

/** Wheel down until the section is pinned at the top of the screen. */
async function scrollToPin(page: Page, id: string) {
  await page.mouse.move(720, 450)
  const top = () => page.evaluate((s) => Math.round(document.getElementById(s)!.getBoundingClientRect().top), id)
  for (let i = 0; i < 200 && (await top()) > 0; i++) {
    await page.mouse.wheel(0, Math.min(150, Math.max(10, await top())))
    await page.waitForTimeout(120)
  }
  expect(await isPinned(page, id), `${id} is pinned`).toBe(true)
}

/** Wheel through the pin until the target shows, the section still pinned. */
async function playUntilShown(page: Page, id: string, selector: string, opacity = 1) {
  await scrollToPin(page, id)
  for (let i = 0; i < 40 && (await look(page, selector)).opacity < opacity; i++) {
    await page.mouse.wheel(0, 50)
    await page.waitForTimeout(120)
  }
  // let the smooth scroll settle
  await page.waitForTimeout(1300)
  expect((await look(page, selector)).opacity, 'target is shown').toBeGreaterThanOrEqual(opacity)
  expect(await isPinned(page, id), 'section is still pinned').toBe(true)
}

/** One real click: the button stays down for a moment, as a finger does. */
async function clickOnce(page: Page, selector: string) {
  const box = await look(page, selector)
  await page.mouse.move(box.left + Math.min(box.width / 2, 60), box.top + Math.min(box.height / 2, 20))
  await page.mouse.down()
  await page.waitForTimeout(70)
  await page.mouse.up()
}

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

test('About pins: the keyboard reveals the section it enters', async ({ page }) => {
  await page.goto('/fr/about', { waitUntil: 'networkidle' })
  // education holds nothing to focus
  for (const id of ['about-experience', 'about-stack', 'about-interests']) {
    expect(await isPinned(page, id), `${id} is not played yet`).toBe(true)
    const inside = () => page.evaluate((s) => !!document.activeElement?.closest(`#${s}`), id)
    for (let i = 0; i < 60 && !(await inside()); i++) await page.keyboard.press('Tab')
    expect(await inside(), `focus is in ${id}`).toBe(true)
    await page.waitForTimeout(400)
    expect(await inside(), 'focus is kept').toBe(true)
    expect(await isPinned(page, id), 'the pin is gone').toBe(false)
    const hidden = await page.locator(`#${id} :is(h2, h3, article, summary, a)`).evaluateAll((nodes) =>
      nodes.filter((el) => {
        let opacity = 1
        for (let a: Element | null = el; a; a = a.parentElement) opacity *= Number(getComputedStyle(a).opacity)
        return opacity < 1
      }).length,
    )
    expect(hidden, 'blocks still hidden').toBe(0)
    expect((await look(page, ':focus')).inView, 'the focused element is on screen').toBe(true)
  }
})

const LINKS = [
  { name: 'an internship', id: 'about-experience', selector: '#about-experience article a' },
  { name: 'a language pawn', id: 'about-stack', selector: '#about-stack li[data-language] a' },
  { name: 'an interest', id: 'about-interests', selector: '#about-interests a' },
]

for (const { name, id, selector } of LINKS) {
  test(`About pins: one click opens the project of ${name}`, async ({ page }) => {
    await page.goto('/fr/about', { waitUntil: 'networkidle' })
    await playUntilShown(page, id, selector)
    const href = await page.locator(selector).first().getAttribute('href')
    await clickOnce(page, selector)
    await expect(page).toHaveURL(new RegExp(`${href}$`), { timeout: 8000 })
  })
}

test('About pins: one click opens the other experience, which stays in place', async ({ page }) => {
  await page.goto('/fr/about', { waitUntil: 'networkidle' })
  const summary = '#about-experience summary'
  // last block of the section: fully shown only once the pin is over
  await playUntilShown(page, 'about-experience', summary, 0.5)
  const before = await look(page, summary)
  await clickOnce(page, summary)
  await expect(page.locator('#about-experience details')).toHaveAttribute('open', '')
  await page.waitForTimeout(800)
  const after = await look(page, summary)
  expect(Math.abs(after.top - before.top), 'the summary does not move').toBeLessThan(2)
})

test('About pins: a link not printed yet does not take the mouse', async ({ page }) => {
  await page.goto('/fr/about', { waitUntil: 'networkidle' })
  for (const { id, selector } of LINKS) {
    await scrollToPin(page, id)
    const box = await look(page, selector)
    expect(box.opacity, 'still hidden').toBe(0)
    await expect(page.locator(selector).first()).toHaveCSS('pointer-events', 'none')
  }
})
