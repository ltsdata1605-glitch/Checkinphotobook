/* Gói dist/win-unpacked thành một tệp cài đặt. Cần makensis 3 trong PATH hoặc biến MAKENSIS */
const { execFileSync } = require('child_process'), fs = require('fs'), path = require('path'), { version } = require('./package.json');
const d = path.join(__dirname, 'dist'), png = fs.readFileSync(path.join(__dirname, 'icon-256.png')), dau = Buffer.alloc(22), ico = path.join(d, 'icon.ico');
dau.writeUInt16LE(1, 2); dau.writeUInt16LE(1, 4); dau.writeUInt16LE(1, 10); dau.writeUInt16LE(32, 12); dau.writeUInt32LE(png.length, 14); dau.writeUInt32LE(22, 18); fs.writeFileSync(ico, Buffer.concat([dau, png])); // rộng và cao 0 nghĩa là 256
for (const f of ['dxcompiler.dll', 'dxil.dll']) fs.rmSync(path.join(d, 'win-unpacked', f), { force: true }); // chỉ dùng cho WebGPU. Tệp cài phải dưới 100 MB thì GitHub mới nhận
const ra = path.join(d, `Cai-Tram-In-${version}.exe`);
execFileSync(process.env.MAKENSIS || 'makensis', ['-V2', '-INPUTCHARSET', 'UTF8', `-DRA=${ra}`, `-DICO=${ico}`, `-DNGUON=${path.join(d, 'win-unpacked')}`, `-DBAN=${version}`, path.join(__dirname, 'cai-dat.nsi')], { stdio: 'inherit' }); console.log(ra, fs.statSync(ra).size);
