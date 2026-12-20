import { paint, screenMap } from '../paint.js';
import { unlit } from '../kit.js';
import { sound } from '../book/audio.js';

export function setup(k) {
  const memo = (bg, ink, lines, round = false) =>
    paint(512, 512, (c, w, h) => {
      c.fillStyle = bg;
      if (round) {
        c.beginPath();
        c.arc(256, 256, 255, 0, Math.PI * 2);
        c.fill();
        c.clip();
      } else c.fillRect(0, 0, w, h);
      c.textAlign = 'center';
      c.fillStyle = ink;
      c.font = 'bold 40px Georgia';
      c.fillText(lines[0], 256, 104);
      c.fillRect(69, 143, 374, 4);
      lines.slice(1).forEach((s, i) => {
        c.font = i === 0 ? 'bold 57px sans-serif' : '45px sans-serif';
        c.fillText(s, 256, 239 + i * 85);
      });
    });
  k.book = {
    keyboard: true,
    badge: 'WEB-01',
    pin: memo('#eff0d7', '#89452b', ['C O R N E R', '08 . 15', '用這張啦', '× 2']),
    note: memo('#ffdd75', '#624229', ['B A C K U P', '23:55', '媒體庫', '23:59  資料庫']),
    coaster: memo('#ffeccc', '#385541', ['C O R N E R', '08  /  15', '靠窗座位', '兩杯咖啡'], true),
    cardBack: paint(640, 764, (c, w, h) => {
      c.fillStyle = '#ffeecb';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#9a8866';
      c.lineWidth = 2;
      for (let y = 198; y < 680; y += 102) {
        c.beginPath();
        c.moveTo(48, y);
        c.lineTo(592, y);
        c.stroke();
      }
      c.fillStyle = '#9f5531';
      c.font = 'bold 30px monospace';
      c.fillText('08 / 15      20:14', 59, 98);
      c.translate(68, 177);
      c.rotate(-0.035);
      c.fillStyle = '#2b453d';
      c.font = 'bold 58px sans-serif';
      c.fillText('用這張啦.jpg', 0, 0);
      c.font = '38px sans-serif';
      c.fillText('「不然叫角落好了」', 0, 210);
      c.fillStyle = '#994424';
      c.font = 'bold 36px sans-serif';
      c.fillText('開站那天拍的', 0, 312);
    }),
    screens: [
      screenMap(false),
      paint(1024, 600, (c, w, h) => {
        c.fillStyle = '#0c292e';
        c.fillRect(0, 0, w, h);
        c.fillStyle = '#80c4a4';
        c.font = 'bold 30px monospace';
        c.fillText('CORNER  /  WEB-01', 68, 86);
        c.fillStyle = '#fbedc9';
        c.font = '37px monospace';
        c.fillText('$ ls', 68, 203);
        c.fillText('README.txt    notes.md    photos/', 68, 267);
        c.fillStyle = '#edb567';
        c.fillText('$ _', 68, 337);
      }),
    ],
  };
}
export function details(k, power, repaint) {
  const { book, group, box, panel, pick, contact, scene } = k;
  k.objects.set(
    'monitor',
    k.hits
      .find((o) => o.name === 'monitor')
      .position.clone()
      .set(-0.11, 0.977, -0.217),
  );
  k.objects.set('photos', k.objects.get('photos').clone().set(1.52, 1.985, -0.94));
  k.hits = k.hits.filter((o) => o.name !== 'cup');
  const phone = group(book.paper, -0.095, 0.075, 0.046, 0.07);
  contact(phone, 0.012, -0.014, 0, 0.7, 0.98, 0.92);
  box(phone, 0, 0.015, 0, 0.382, 0.05, 0.737, 0xa9947b, 0.024);
  box(phone, 0, 0.031, 0, 0.38, 0.039, 0.733, 0x11212b, 0.019);
  const phoneDisplay = paint(420, 840, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 60, h);
    g.addColorStop(0, '#1d434d');
    g.addColorStop(1, '#ae583a');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.textAlign = 'center';
    c.fillStyle = '#fff8dc';
    c.font = '600 102px sans-serif';
    c.fillText('23:59', 210, 201);
    c.font = '34px sans-serif';
    c.fillText('11 月 12 日　週日', 210, 266);
    c.fillStyle = '#fbf6e7';
    c.beginPath();
    c.roundRect(16, 366, 388, 150, 20);
    c.fill();
    c.textAlign = 'left';
    c.fillStyle = '#1b3639';
    c.font = 'bold 33px sans-serif';
    c.fillText('相簿', 43, 423);
    c.font = '33px sans-serif';
    c.fillText('和小芸分享的相片', 43, 474);
    c.fillStyle = '#ffeecc';
    c.fillRect(131, 806, 158, 7);
  });
  panel(phone, 0, 0.051, 0, 0.35, 0.694, unlit(phoneDisplay), true);
  box(phone, 0, 0.052, -0.321, 0.119, 0.003, 0.022, 0x152021, 0.001);
  pick(phone, 'phone', [0, 0.048, 0], [0.488, 0.156, 0.832], [0, 0.087, 0]);
  // A strip of paper comes out of the actual slot and folds down.
  const strip = group(scene, 0, 0, 0);
  book.printout = strip;
  book.slot.updateWorldMatrix(true, false);
  strip.position.set(0, 0.207, 0.316).applyMatrix4(book.slot.matrixWorld);
  strip.rotation.y = 0.158;
  const stub = group(strip, 0, 0, 0);
  box(stub, 0, 0, 0.135, 0.49, 0.004, 0.27, 0xefe5bc);
  const slip = paint(680, 384, (c, w, h) => {
    c.fillStyle = '#fbefd5';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#275456';
    c.fillRect(355, 29, 296, 18);
    c.font = 'bold 33px Georgia';
    c.fillText('C O R N E R', 370, 103);
    c.font = 'bold 27px monospace';
    c.fillText('12 NOV   23:58', 370, 171);
    c.fillText('2 / 2    PRINT', 370, 220);
    c.fillStyle = '#ac512b';
    c.font = 'bold 41px Georgia';
    c.fillText('OK', 374, 321);
  });
  panel(stub, 0, 0.003, 0.135, 0.485, 0.265, unlit(slip), true);
  const image = new Image();
  image.onload = () => {
    slip.image.getContext('2d').drawImage(image, 295, 477, 646, 676, 28, 31, 304, 317);
    slip.needsUpdate = true;
    repaint();
  };
  image.src = '/photos/0815-cafe-corner.webp';
  const hero = book.screens[1];
  const stamp = new Image();
  stamp.onload = () => {
    const ctx = hero.image.getContext('2d');
    ctx.fillStyle = '#fcf2db';
    ctx.fillRect(0, 0, 1024, 600);
    ctx.fillStyle = '#293538';
    ctx.font = 'bold 61px serif';
    ctx.fillText('角 落', 56, 93);
    ctx.drawImage(stamp, 0, 551, 1086, 462, 52, 135, 920, 390);
    hero.needsUpdate = true;
    repaint();
  };
  let printed = false;
  window.addEventListener('desk:sound', (e) => sound(e.detail));
  const card = book.flipCard;
  const base = card.position.clone();
  return (amount, lift, active, done, flip) => {
    if (done && !printed) {
      printed = true;
      stamp.src = '/photos/0815-cafe-corner.webp';
    }
    power(active || done);
    book.mug.position.y = 0.013 + lift * 0.48;
    book.mug.position.x = 1.678 + lift * 0.305;
    strip.visible = amount > 0.004;
    strip.rotation.x = 0.18 + 0.44 * amount;
    stub.scale.z = amount;
    card.position.copy(base);
    card.position.z += 0.73 * flip + 0.15 * Math.sin(flip * Math.PI);
    card.position.x -= 0.178 * flip;
    card.position.y -= 0.053 * flip;
    card.rotation.set(-0.065 * flip, 2.786 * flip, 0.145 - 0.108 * flip);
    card.scale.setScalar(1 + flip * 0.11);
  };
}
