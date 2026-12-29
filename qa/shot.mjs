import { chromium } from 'playwright-core'
const exe = process.env.HOME + '/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell'
const b = await chromium.launch({ executablePath: exe })
const base = process.env.BASE || 'http://localhost:4325'
for (const [name, path, w] of [['home-390','/',390],['home-320','/',320],['home-430','/',430],['products-390','/products',390],['about-390','/about',390],['contact-390','/contact',390],['home-1440','/',1440],['products-1440','/products',1440]]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } })
  const errors = []
  p.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  await p.goto(base + path, { waitUntil: 'networkidle' }).catch(()=>{})
  if (name === 'home-390') { await p.waitForTimeout(350); await p.screenshot({ path: 'qa/loader-390.png' }) }
  await p.waitForTimeout(1900)
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  const loaderGone = await p.evaluate(() => !document.querySelector('.loader'))
  console.log(name, 'overflow', overflow, 'loaderGone', loaderGone, 'errors', errors.length, errors[0] || '')
  await p.screenshot({ path: `qa/${name}.png` })
  await p.close()
}
// interaction check: checklist tick + form preview
const p = await b.newPage({ viewport: { width: 390, height: 900 } })
await p.goto(base + '/', { waitUntil: 'networkidle' }).catch(()=>{})
await p.waitForTimeout(1600)
await p.evaluate(() => document.querySelector('.check-row')?.scrollIntoView())
await p.waitForTimeout(600)
await p.click('.check-row')
await p.waitForTimeout(300)
console.log('checklist', await p.evaluate(() => document.body.innerText.includes('1/5 ready')))
await p.screenshot({ path: 'qa/checklist-390.png' })
await b.close()
