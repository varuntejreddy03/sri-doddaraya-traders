import { chromium } from 'playwright-core'
const exe = process.env.HOME + '/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell'
const b = await chromium.launch({ executablePath: exe })
for (const [name,path,w] of [['home-1440','/',1440],['products-1440','/products',1440],['about-1440','/about',1440],['contact-1440','/contact',1440],['home-390','/',390]]) {
 const p=await b.newPage({viewport:{width:w,height:900}}); const e=[]
 p.on('console',m=>{if(m.type()==='error')e.push(m.text())})
 await p.goto('http://localhost:4325'+path,{waitUntil:'networkidle'}).catch(()=>{})
 await p.waitForTimeout(1900)
 console.log(name,'overflow',await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth),'h1',await p.evaluate(()=>{const h=document.querySelector('h1');return h?getComputedStyle(h).fontSize+' h='+Math.round(h.getBoundingClientRect().height):'none'}),'errors',e.length)
 await p.screenshot({path:`qa/${name}.png`}); await p.close()
}
await b.close()
