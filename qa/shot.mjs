import { chromium } from 'playwright-core'
const exe = process.env.HOME + '/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell'
const b = await chromium.launch({ executablePath: exe })
for (const [name, path, w] of [['home-390','/',390],['home-320','/',320],['products-390','/products',390],['contact-390','/contact',390],['home-1440','/',1440]]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } })
  await p.goto('http://localhost:4325' + path, { waitUntil: 'networkidle' }).catch(()=>{})
  await p.waitForTimeout(1200)
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  console.log(name, 'overflow', overflow)
  await p.screenshot({ path: `qa/${name}.png` })
  await p.close()
}
await b.close()
