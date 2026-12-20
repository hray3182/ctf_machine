// Developer-only captures. The probe shares every model, projection and
// light with the playable scene; no player state or gameplay API is used.
const { chromium } = require('../../app/testdata/node_modules/playwright');
const esbuild = require('../../../tools/room/node_modules/esbuild');
const fs = require('node:fs/promises');
const path = require('node:path');
const dir = path.resolve(__dirname, '../www/stills');

const probe = `
import { makeView } from './view.js'
const room=makeView(()=>{},()=>{})
window.poster=async ([view,props])=>{
 const state={step:view,view,walk:0,opposite:0,pawn:0,guess:0,pins:[1,2,4,5],stamped:false,printed:false,powered:false,lifted:false,...props}
 const keys=view==='desk'?['tower','book','phone','cup','photos','note','printer']:['book','reverse','window'].includes(view)?[1,2,3,4,5,6,7,8,9,'lit','point']:[]
 const targets=document.querySelector('#targets')
 targets.replaceChildren()
 for(const key of keys){
   const node=document.createElement('span')
   node.dataset.spot=key
   targets.append(node)
 }
 room.refresh(state)
 await Promise.all(Array.from(document.images,img=>img.decode().catch(()=>{})))
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
 if(document.body.dataset.scene!=='live')throw new Error('A WebGL 2 renderer is required')
 return Object.fromEntries([...targets.children].map(n=>[n.dataset.spot,[parseInt(n.style.left),parseInt(n.style.top)]]))
}
`;

async function capture() {
  const code = await esbuild.build({
    stdin: { contents: probe, resolveDir: path.resolve(__dirname, '../../../tools/room/book') },
    bundle: true,
    format: 'iife',
    write: false,
  });
  const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    await page.route('**/book.js', route =>
      route.fulfill({ body: code.outputFiles[0].text, contentType: 'text/javascript' })
    );
    await page.goto(process.argv[2]);
    await page.addStyleTag({
      content:
        'body:not([data-view=desk]) #viewport{width:100%;height:100%}#game>:not(#world),#world::after,#targets{display:none!important}',
    });
    await page.evaluate(() => document.fonts.ready);
    await fs.mkdir(dir, { recursive: true });
    const frames = [
      ['desk', 'desk', {}, 1440, 900],
      ['square', 'desk', {}, 1040, 1040],
      ['portrait', 'desk', {}, 748, 1496],
      ['town', 'book'],
      ['window', 'window', { stamped: true, pawn: 9 }],
      ['draft', 'draft', { stamped: true, pawn: 9 }],
      ['back', 'reverse', { stamped: true, pawn: 9 }],
      ['close', 'reverse', { stamped: true, pawn: 9, opposite: 1 }],
      ['cup', 'cup'],
      ['lift', 'cup', { lifted: true }],
      ['photos', 'photos'],
      ['printer', 'printer'],
      ['sheet', 'printer', { printed: true }],
      ['note', 'note'],
      ['phone', 'phone'],
      ['console', 'console', { powered: true }],
    ];
    const layout = {};
    for (const [name, view, state = {}, w = 1040, h = 820] of frames) {
      await page.setViewportSize({ width: w, height: h });
      await page.waitForFunction(
        ([w, h]) => document.querySelector('#desk').width === w && document.querySelector('#desk').height === h,
        [w, h]
      );
      const points = await page.evaluate(data => window.poster(data), [view, state]);
      await page.locator('#desk').screenshot({ path: path.join(dir, name + '.jpg'), quality: 88 });
      layout[name] = { w, h, points };
    }
    await fs.writeFile(path.join(dir, 'frames.json'), JSON.stringify(layout, null, 2) + '\n');
  } finally {
    await browser.close();
  }
}
capture().catch(err => {
  console.error(err);
  process.exitCode = 1;
});
