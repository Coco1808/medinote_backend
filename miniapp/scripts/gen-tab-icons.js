/** 生成 tabBar 占位图标（81x81 纯色 PNG） */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

function crc32(buf) {
  let c = ~0;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
  }
  return (c ^ ~0) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function png(color, active) {
  const w = 81;
  const h = 81;
  const raw = Buffer.alloc((w * 4 + 1) * h);
  const [r, g, b] = active ? [13, 148, 136] : [100, 116, 139];
  for (let y = 0; y < h; y++) {
    const row = y * (w * 4 + 1);
    raw[row] = 0;
    for (let x = 0; x < w; x++) {
      const i = row + 1 + x * 4;
      raw[i] = r;
      raw[i + 1] = g;
      raw[i + 2] = b;
      raw[i + 3] = 255;
    }
  }
  const compressed = zlib.deflateSync(raw);
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([
    sig,
    chunk('IHDR', ihdr),
    chunk('IDAT', compressed),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const dir = path.join(__dirname, '../src/assets');
fs.mkdirSync(dir, { recursive: true });
const names = [
  ['tab-home', false],
  ['tab-home-active', true],
  ['tab-patient', false],
  ['tab-patient-active', true],
  ['tab-remind', false],
  ['tab-remind-active', true],
  ['tab-family', false],
  ['tab-family-active', true],
  ['tab-profile', false],
  ['tab-profile-active', true],
];
for (const [name, active] of names) {
  fs.writeFileSync(path.join(dir, `${name}.png`), png(null, active));
}
console.log('tab icons generated');
