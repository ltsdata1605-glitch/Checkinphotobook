/* Safari cắt chữ tô màu chuyển (nhũ vàng) theo chiều cao chuẩn của phông, nên nét thư pháp vượt lên trên bị cụt.
   Ở đây vẽ chữ một màu ra lớp riêng, phủ màu chuyển lên đúng phần chữ rồi chép lại. Chữ một màu vẫn vẽ như thường. */
{
  const P = CanvasRenderingContext2D.prototype, goc = P.fillText, dat = P.setTransform, KIEU = ['font', 'textAlign', 'textBaseline', 'direction', 'letterSpacing', 'wordSpacing', 'fontKerning']; let lop = null;
  P.fillText = function (t, x, y, ...r) {
    const mau = this.fillStyle; if (!(mau instanceof CanvasGradient)) return goc.call(this, t, x, y, ...r);
    const px = parseFloat(this.font.match(/([\d.]+)px/)?.[1]) || 10, d = this.measureText(t), m = this.getTransform();
    const x0 = x - Math.max(d.actualBoundingBoxLeft, 0) - px, x1 = x + Math.max(d.actualBoundingBoxRight, d.width) + px, y0 = y - Math.max(d.actualBoundingBoxAscent, px) - px, y1 = y + Math.max(d.actualBoundingBoxDescent, px * .3) + px;
    const g = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([a, b]) => [m.a * a + m.c * b + m.e, m.b * a + m.d * b + m.f]), X = Math.max(0, Math.floor(Math.min(...g.map(q => q[0])))), Y = Math.max(0, Math.floor(Math.min(...g.map(q => q[1])))), w = Math.min(this.canvas.width, Math.ceil(Math.max(...g.map(q => q[0])))) - X, h = Math.min(this.canvas.height, Math.ceil(Math.max(...g.map(q => q[1])))) - Y;
    if (!(w > 0 && h > 0)) return;
    lop ||= document.createElement('canvas'); lop.width = w; lop.height = h; const c = lop.getContext('2d'); dat.call(c, m.a, m.b, m.c, m.d, m.e - X, m.f - Y); for (const k of KIEU) if (k in c) c[k] = this[k];
    c.fillStyle = '#000'; goc.call(c, t, x, y, ...r); c.globalCompositeOperation = 'source-in'; c.fillStyle = mau; c.fillRect(x0, y0, x1 - x0, y1 - y0);
    this.save(); dat.call(this, 1, 0, 0, 1, 0, 0); this.drawImage(lop, X, Y); this.restore(); lop.width = lop.height = 0;
  };
}
