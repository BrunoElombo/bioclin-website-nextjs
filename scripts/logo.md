# Regenerating the logo derivatives

`assets/logo.jpg` is the source of truth. Five files are derived from it and
committed, rather than generated at build time, because they change only when the
logo does:

| File | What it is |
| --- | --- |
| `public/logo-mark.png` | Mark only, transparent. Used by `components/Logo.js`. |
| `public/logo.png` | Full lockup, transparent. Used by the JSON-LD and the OG card. |
| `app/icon.png` | Favicon, 200x200, mark padded into a square. |
| `app/apple-icon.png` | Touch icon, 180x180, flattened onto white. |
| `app/opengraph-image.png` | Social card, 1200x630, lockup centred on white. |

After replacing `assets/logo.jpg`, re-measure the crop and re-run the script
below. `sharp` is already present as a Next.js dependency.

## Measure first

The crop boxes below are specific to the supplied file: the mark occupies
y 10-153, the wordmark y 155-179, and the ink spans x 25-167. A new logo will
differ. This prints the ink bounding box and the blank row between mark and
wordmark:

```bash
node -e "
const sharp=require('sharp');
(async()=>{
  const {data,info}=await sharp('assets/logo.jpg').raw().toBuffer({resolveWithObject:true});
  const {width:w,height:h,channels:c}=info;
  const ink=(x,y)=>{const o=(y*w+x)*c;return Math.min(data[o],data[o+1],data[o+2])<235;};
  let x0=1e9,x1=-1,y0=1e9,y1=-1;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(ink(x,y)){
    if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y;
  }
  console.log('ink bbox', {x0,y0,x1,y1});
  for(let y=y0;y<=y1;y++){
    let n=0; for(let x=0;x<w;x++) if(ink(x,y)) n++;
    if(n===0) console.log('blank row at y='+y);
  }
})();
"
```

## Generate

Adjust `mark` and `full` to the measurements above, then run from the project
root. The white background becomes alpha on a ramp rather than a hard threshold,
which is what keeps the ribbon edges smooth.

```bash
node -e "
const sharp = require('sharp');
const SRC = 'assets/logo.jpg';
const mark = { left: 24, top: 9, width: 145, height: 146 };
const full = { left: 24, top: 9, width: 145, height: 172 };

async function transparent(crop) {
  const { data, info } = await sharp(SRC).extract(crop).ensureAlpha()
    .raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  for (let i = 0; i < width * height; i++) {
    const o = i * channels;
    const min = Math.min(data[o], data[o + 1], data[o + 2]);
    data[o + 3] = min >= 245 ? 0 : min > 225 ? Math.round(((245 - min) / 20) * 255) : 255;
  }
  return sharp(data, { raw: { width, height, channels } }).png();
}

(async () => {
  const clear = { r: 0, g: 0, b: 0, alpha: 0 };
  await (await transparent(mark)).toFile('public/logo-mark.png');
  await (await transparent(full)).toFile('public/logo.png');
  await (await transparent(mark)).resize(176, 176, { fit: 'contain', background: clear })
    .extend({ top: 12, bottom: 12, left: 12, right: 12, background: clear })
    .toFile('app/icon.png');
  await (await transparent(mark)).resize(148, 148, { fit: 'contain', background: '#ffffff' })
    .flatten({ background: '#ffffff' })
    .extend({ top: 16, bottom: 16, left: 16, right: 16, background: '#ffffff' })
    .toFile('app/apple-icon.png');
  const lockup = await (await transparent(full)).resize({ height: 340 }).toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#ffffff' } })
    .composite([{ input: lockup, gravity: 'center' }]).png()
    .toFile('app/opengraph-image.png');
})();
"
```

## Check it on both grounds

A white halo only shows against dark. This writes the mark onto petrol and white
side by side:

```bash
node -e "
const sharp=require('sharp');
(async()=>{
  const mark = await sharp('public/logo-mark.png').resize({height:130}).toBuffer();
  const white = await sharp({create:{width:180,height:160,channels:4,background:'#ffffff'}}).png().toBuffer();
  await sharp({create:{width:420,height:160,channels:4,background:'#0d2b3a'}})
    .composite([{input:mark,left:20,top:15},{input:white,left:220,top:0},{input:mark,left:245,top:15}])
    .png().toFile('logo-check.png');
})();
"
```

## The 200px ceiling

The source is 200x200, so nothing here can be made larger without softening.
The header mark renders at 40px and the OG lockup at 340px tall, which is about
as far as it stretches. If the logo is ever needed bigger, ask for vector art:
an SVG would also let `Logo.js` drop `next/image` and inline the mark instead.
