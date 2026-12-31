// Orthographic projection in model units, with back-face culling on each convex shell.
export function draw(canvas, yaw, tilt, zoom, [body, cloth, metal, strap]) {
  const c = canvas.getContext("2d"),
    W = canvas.width,
    H = canvas.height;
  const cos = Math.cos,
    sin = Math.sin,
    pi = Math.PI,
    ca = cos(yaw),
    sa = sin(yaw),
    cb = cos(tilt),
    sb = sin(tilt);
  const tone = (hex, f) =>
    "rgb(" +
    hex
      .slice(1)
      .match(/../g)
      .map((v) => Math.round(parseInt(v, 16) * f))
      .join(",") +
    ")";
  const proj = ([x, y, z]) => [
    x * ca - z * sa,
    y * cb + (x * sa + z * ca) * sb,
  ];
  const poly = (v, fill, edge, w = 0.6) => {
    c.beginPath();
    v.forEach((p, i) => (i ? c.lineTo(...proj(p)) : c.moveTo(...proj(p))));
    c.closePath();
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (edge) {
      c.strokeStyle = edge;
      c.lineWidth = w;
      c.stroke();
    }
  };
  function oval(x, y, z, r, k = 1, count = 72) {
    return Array.from({ length: count }, (_, i) => [
      x + cos((2 * pi * i) / count) * r,
      y + sin((2 * pi * i) / count) * r * k,
      z,
    ]);
  }
  function rect(x, y, w, h, r, z) {
    const pts = [];
    for (let k = 0; k < 4; k++)
      for (let j = 0; j <= 10; j++) {
        const a = ((k + j / 10) * pi) / 2;
        pts.push([
          x + (k === 0 || k === 3 ? 1 : -1) * (w / 2 - r) + r * cos(a),
          y + (k < 2 ? 1 : -1) * (h / 2 - r) + r * sin(a),
          z,
        ]);
      }
    return pts;
  }
  function shell(points, d, color, rim = false) {
    const rear = points.map(([x, y, z]) => [x, y, z - d]);
    for (let i = 0; i < points.length; i++) {
      const j = (i + 1) % points.length;
      let dx = points[j][0] - points[i][0],
        dy = points[j][1] - points[i][1];
      const len = Math.hypot(dx, dy) || 1;
      if (dy * sa * cb + dx * sb <= 0) continue;
      const shade = tone(color, 0.82 + (0.28 * dx) / len - (0.12 * dy) / len);
      poly([points[i], points[j], rear[j], rear[i]], shade, shade, 0.5);
    }
    poly(ca >= 0 ? points : rear, color, rim ? "#ffffff47" : null, 1.6);
  }
  const dot = (x, y, z, r, h) => poly(oval(x, y, z, r), h);
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = "#e9e7df";
  c.fillRect(0, 0, W, H);
  c.translate(W / 2, H * 0.5 + (strap ? 32 : 0));
  c.scale(zoom, zoom);
  c.save();
  c.translate(6, 168);
  c.scale(1, 0.28);
  let shadow = c.createRadialGradient(0, 0, 10, 0, 0, 320);
  shadow.addColorStop(0, "#27241782");
  shadow.addColorStop(0.7, "#27241738");
  shadow.addColorStop(1, "#27241700");
  c.fillStyle = shadow;
  c.fillRect(-330, -330, 660, 660);
  c.restore();
  for (let x of [-160, 160])
    for (let z of [-53, 53])
      shell(rect(x, 148, 53, 20, 6, z + 17), 34, "#30302a");
  shell(rect(0, 0, 470, 290, 32, 91), 182, body, true);
  if (ca < 0) {
    poly(rect(0, 12, 212, 94, 10, -92), "#262925", "#fff5");
    for (let j = -5; j <= 5; j++)
      poly(rect(15 * j, -80, 6, 40, 3, -92), "#1117");
    for (const x of [-62, -30]) {
      dot(x, 12, -93, 12, metal);
      dot(x, 12, -94, 8, "#161812");
    }
    poly(rect(39, 12, 55, 16, 6, -94), "#10110e", metal, 2);
    for (let x of [-92, 92]) for (let y of [-22, 46]) dot(x, y, -94, 3, metal);
  } else {
    shell(rect(-54, 0, 308, 248, 24, 97), 6, tone(body, 0.66));
    shell(rect(-54, 0, 302, 242, 21, 101), 5, cloth, true);
    // A woven pattern follows the actual projected face.
    c.save();
    const [x, y] = proj([-205, -121, 102]);
    c.transform(ca, sa * sb, 0, cb, x, y);
    c.beginPath();
    c.roundRect(0, 0, 302, 242, 21);
    c.clip();
    for (let i = 0; i < 62; i++) {
      c.fillStyle = i % 2 ? "#fff2" : "#0002";
      c.fillRect(0, i * 4, 302, 1);
      c.fillStyle = "#0008";
      for (let j = 0; j < 76; j++)
        c.fillRect(4 * j + 2 * (i % 2), 4 * i, 2.5, 2.2);
    }
    c.fillStyle = metal;
    c.fillRect(19, 199, 70, 24);
    c.fillStyle = "#292722";
    c.font = "bold 11px sans-serif";
    c.fillText("F I E L D", 32, 216);
    c.restore();
    for (const y of [-52, 61]) {
      const r = y < 0 ? 41 : 25;
      for (let j = 0; j <= 20; j++) {
        const a = ((j / 20) * 1.5 + 0.75) * pi;
        dot(
          164 + (r + 11) * cos(a),
          y + (r + 11) * sin(a),
          92,
          j % 5 === 0 ? 2.3 : 1.1,
          "#26251f",
        );
      }
      dot(164, y, 92, r + 3, "#282722");
      shell(oval(164, y, 109, r), 16, metal, true);
      dot(164, y, 110, r - 5, tone(metal, 0.85));
      dot(164, y, 111, r - 6, metal);
      poly(rect(164, y - r / 2, 3, r * 0.63, 1, 112), "#2e2d29");
    }
    dot(163, 115, 92, 5, "#34352b");
    dot(163, 115, 93, 3, "#d6ff82");
  }
  if (strap) {
    const arch = [];
    for (let j = 0; j <= 72; j++)
      arch.push([-148 + (296 * j) / 72, -148 - 67 * sin((pi * j) / 72), 14]);
    const band = arch.concat(
      arch
        .slice()
        .reverse()
        .map(([x, y, z]) => [x, y + 9, z]),
    );
    shell(band, 28, "#71412b");
  }
  if (strap)
    for (const x of [-148, 148]) shell(rect(x, -145, 33, 10, 3, 16), 32, metal);
}
