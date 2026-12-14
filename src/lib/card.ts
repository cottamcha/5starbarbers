import { shop } from '../data/shop';
import { imagePath, demonstration } from '../data/photos';
import type { Card } from './recommend';
export const disclaimer = 'Your barber will check the final cut suits your hair and growth pattern.';
export function cardText(card: Card) {
  return [
    shop.name + ' | Cut Card',
    card.title,
    ...card.choices.map((pair) => pair.join(' · ')),
    card.notes,
    disclaimer,
  ].join('\n');
}
export async function drawCard(card: Card) {
  const images = await Promise.all(
    card.refs.map(async (p) => {
      const img = new Image();
      img.src = imagePath(p.id);
      await img.decode();
      return img;
    }),
  );
  await document.fonts.ready;
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1580;
  const ctx = canvas.getContext('2d')!;
  const body = '"Archivo Variable", sans-serif';
  const ink = '#171714';
  ctx.fillStyle = '#ede8dc';
  ctx.fillRect(0, 0, 1080, 1580);
  ctx.fillStyle = ink;
  ctx.fillRect(0, 0, 1080, 128);
  ctx.fillStyle = '#b9bf99';
  ctx.font = '44px Anton';
  ctx.fillText(shop.name.toUpperCase(), 55, 84, 670);
  ctx.fillText('CUT CARD', 850, 84);
  ctx.fillStyle = ink;
  ctx.font = '88px Anton';
  ctx.fillText(card.title.toUpperCase(), 55, 253, 970);
  images.forEach((img, i) => {
    const w = images.length === 1 ? 464 : (970 - 16 * (images.length - 1)) / images.length;
    const x = 55 + i * (w + 16);
    const height = images.length === 3 ? 314 : 464;
    const crop = Math.min(img.height, (img.width * height) / w);
    ctx.drawImage(img, 0, (img.height - crop) * 0.12, img.width, crop, x, 300, w, height);
    if (images.length === 1) {
      ctx.fillStyle = '#a93629';
      ctx.fillRect(540, 300, 485, 464);
      ctx.fillStyle = '#ede8dc';
      ctx.font = '105px Anton';
      ctx.fillText('FIVE STARS', 568, 514, 425);
      ctx.font = '700 32px ' + body;
      ctx.fillText('HAIR MASTERS', 573, 584, 416);
      ctx.fillRect(573, 626, 414, 3);
      ctx.font = '700 32px ' + body;
      ctx.fillText(shop.city.toUpperCase() + ', UK', 573, 700, 410);
      ctx.fillStyle = ink;
    }
    if (images.length === 3) {
      ctx.font = '36px Anton';
      ctx.fillText(card.refs[i].title.toUpperCase(), x, 682, w);
    }
  });
  ctx.font = '600 26px ' + body;
  ctx.fillText(card.caption + (demonstration ? '  /  AI demo imagery' : ''), 55, 803);
  card.choices.forEach(([key, value], i) => {
    const y = 880 + i * 64;
    ctx.fillRect(55, y - 45, 970, 2);
    ctx.font = '600 28px ' + body;
    ctx.fillText(key.toUpperCase(), 55, y);
    ctx.font = '800 35px ' + body;
    ctx.fillText(value, 450, y, 575);
  });
  ctx.fillRect(55, 1157, 970, 2);
  ctx.font = '500 33px ' + body;
  let y = 1214,
    line = '';
  for (const word of card.notes.split(' ')) {
    if (ctx.measureText(line + word).width > 970) {
      ctx.fillText(line, 55, y);
      line = '';
      y += 44;
    }
    line += word + ' ';
  }
  ctx.fillText(line, 55, y);
  ctx.fillStyle = '#b9bf99';
  ctx.fillRect(0, 1480, 1080, 100);
  ctx.fillStyle = ink;
  ctx.font = '600 27px ' + body;
  ctx.fillText(disclaimer, 55, 1542, 970);
  return canvas.toDataURL('image/png');
}
