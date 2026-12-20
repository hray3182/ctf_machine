// The printer, acetate and souvenir all plot the very same recovered CSV.
export function trace(c, points, x, y, size, color, width = 2.6) {
  if (!points?.length) return;
  c.save();
  c.translate(x, y);
  c.scale(size / 100, size / 100);
  c.strokeStyle = c.fillStyle = color;
  c.lineJoin = c.lineCap = 'round';
  c.lineWidth = width;
  c.beginPath();
  points.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py)));
  c.stroke();
  for (const [px, py] of points) {
    c.beginPath();
    c.arc(px, py, width * 0.76, 0, Math.PI * 2);
    c.fill();
  }
  c.restore();
}
export function plotScreen(c, points, mode) {
  const w = c.canvas.width,
    h = c.canvas.height;
  c.fillStyle = '#102726';
  c.fillRect(0, 0, w, h);
  c.font = 'bold 27px monospace';
  c.textAlign = 'left';
  c.fillStyle = '#a3dabd';
  c.fillText('R–03   /   ' + mode, 54, 62);
  c.strokeStyle = '#28514a';
  c.lineWidth = 2;
  c.strokeRect(53, 96, 460, 460);
  c.fillStyle = '#3a6156';
  for (let i = 0; i < 11; i++)
    for (let j = 0; j < 11; j++) {
      c.fillRect(71 + 42 * i, 115 + 42 * j, 3, 3);
    }
  trace(c, points, 72, 116, 420, '#ffd590', 1.46);
  if (!points.length) {
    c.fillStyle = '#e5c88d';
    c.font = 'bold 34px monospace';
    c.fillText('queue.jwe', 187, 335);
  }
  c.fillStyle = '#d2e5c7';
  c.font = '23px monospace';
  c.fillText('JWE   dir / A256GCM', 584, 150);
  c.fillText('HKDF  SHA-256', 584, 198);
  c.fillStyle = '#90c5b7';
  c.fillText('SALT  16 bytes', 584, 262);
  c.fillText('KEY   32 bytes', 584, 303);
  c.fillStyle = '#f3d489';
  c.fillText('PEN', 584, 405);
  c.font = 'bold 48px monospace';
  c.fillText(String(points.length).padStart(2, '0'), 584, 469);
  c.fillStyle = '#1422212e';
  for (let y = 0; y < h; y += 4) c.fillRect(0, y, w, 1);
}
