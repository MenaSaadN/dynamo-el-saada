(function() {
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => {
    a = hex(a);
    b = hex(b);
    return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join("");
  };
  const lum = (h) => {
    const [r, g, b] = hex(h);
    return (r * 0.299 + g * 0.587 + b * 0.114) / 255;
  };
  const rnd = (i) => {
    const s = Math.sin(i * 127.1 + 11.7) * 43758.5453;
    return s - Math.floor(s);
  };
  function rays(c, w, h, cx, cy, rot, a, b, n = 14) {
    c.fillStyle = a;
    c.fillRect(0, 0, w, h);
    c.fillStyle = b;
    const L = w + h;
    for (let i = 0; i < n; i++) {
      const t = rot + i * 2 * Math.PI / n, d = Math.PI / n / 2;
      c.beginPath();
      c.moveTo(cx, cy);
      c.lineTo(cx + Math.cos(t - d) * L, cy + Math.sin(t - d) * L);
      c.lineTo(cx + Math.cos(t + d) * L, cy + Math.sin(t + d) * L);
      c.fill();
    }
  }
  function coil(c, x, y, r, t, col, front) {
    if (r < 1) return;
    c.save();
    c.translate(x, y);
    c.lineCap = "round";
    [[1.34, -0.42, 1], [1.5, 0.5, -1.25], [1.66, 0.06, 0.8]].forEach(([k, tilt, sp], i) => {
      c.save();
      c.rotate(tilt);
      c.strokeStyle = col;
      c.globalAlpha = front ? 1 : 0.45;
      c.lineWidth = r * (0.055 - 0.01 * i);
      const o = t * sp * 2 + i * 2, seg = 1.15;
      for (let j = 0; j < 3; j++) {
        const s = o + j * 2.094;
        c.beginPath();
        let on = false;
        for (let q = 0; q <= 22; q++) {
          const u = s + seg * q / 22, X = Math.cos(u) * r * k, Y = Math.sin(u) * r * k * 0.3;
          const f = Math.sin(u) > 0;
          if (f === front) {
            on ? c.lineTo(X, Y) : c.moveTo(X, Y);
            on = true;
          } else on = false;
        }
        c.stroke();
      }
      c.restore();
    });
    c.restore();
  }
  function flag(c, x, y, s, t, a, b, tilt) {
    c.save();
    c.translate(x, y);
    c.rotate(tilt);
    c.strokeStyle = "#101426";
    c.lineWidth = s * 0.05;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(0, -s * 2);
    c.stroke();
    const W = s * 1.7, H = s * 1.05, wv = (u) => Math.sin(t * 5 + u * 5) * s * 0.1 * u;
    for (let k = 0; k < 2; k++) {
      c.fillStyle = k ? b : a;
      c.beginPath();
      for (let i = 0; i <= 12; i++) c.lineTo(W * i / 12, -s * 2 + H * k / 2 + wv(i / 12));
      for (let i = 12; i >= 0; i--) c.lineTo(W * i / 12, -s * 2 + H * (k + 1) / 2 + wv(i / 12));
      c.fill();
    }
    c.restore();
  }
  function crowd(c, w, h, t, a, b, H, amp = 1) {
    const u = Math.max(26, Math.min(w, h * 1.1) / 13);
    const cols = [mix(b, "#ffffff", 0.42), b, mix(b, "#101426", 0.5)];
    for (let row = 0; row < 3; row++) {
      const y = h - H * (1 - row * 0.36), s = u * (0.78 + row * 0.24), n = Math.ceil(w / (s * 1.28)) + 2;
      if (row < 2) for (let i = 0; i < Math.ceil(w / (u * 6.5)) + 1; i++) {
        const q = rnd(i * 5 + row * 31 + 3);
        flag(c, (i + 0.15 + q * 0.6) * u * 6.5, y + s, s * 1.25, t + q * 9, row ? "#ffffff" : b, row ? a : "#ffffff", Math.sin(t * 2.2 + q * 8) * 0.22 - 0.1);
      }
      c.fillStyle = c.strokeStyle = cols[row];
      c.lineCap = "round";
      for (let i = 0; i < n; i++) {
        const q = rnd(i + row * 53), x = (i - 0.5 + (q - 0.5) * 0.35) * s * 1.28, j = Math.abs(Math.sin(t * 4.2 + q * 6)) * s * 0.42 * amp, yy = y - j + q * s * 0.2;
        c.beginPath();
        c.arc(x, yy, s * 0.33, 0, 7);
        c.fill();
        c.beginPath();
        c.moveTo(x - s * 0.56, h + 2);
        c.lineTo(x - s * 0.56, yy + s * 0.78);
        c.quadraticCurveTo(x - s * 0.5, yy + s * 0.42, x, yy + s * 0.4);
        c.quadraticCurveTo(x + s * 0.5, yy + s * 0.42, x + s * 0.56, yy + s * 0.78);
        c.lineTo(x + s * 0.56, h + 2);
        c.fill();
        if (q > 0.45) {
          c.lineWidth = s * 0.2;
          const k = Math.sin(t * 4.2 + q * 6) * 0.2;
          for (const d of q > 0.75 ? [-1, 1] : [1]) {
            c.beginPath();
            c.moveTo(x + d * s * 0.45, yy + s * 0.7);
            c.lineTo(x + d * s * (0.68 + k), yy + s * 0.1);
            c.lineTo(x + d * s * (0.5 + k), yy - s * 0.55);
            c.stroke();
          }
        }
      }
      c.fillRect(0, y + u * 1.3, w, h);
    }
  }
  function heartPath(c, r) {
    c.beginPath();
    c.moveTo(0, 0.95 * r);
    c.bezierCurveTo(-0.5 * r, 0.56 * r, -1.1 * r, 0.12 * r, -1.02 * r, -0.38 * r);
    c.bezierCurveTo(-0.93 * r, -0.98 * r, -0.24 * r, -1.02 * r, 0, -0.48 * r);
    c.bezierCurveTo(0.24 * r, -1.02 * r, 0.93 * r, -0.98 * r, 1.02 * r, -0.38 * r);
    c.bezierCurveTo(1.1 * r, 0.12 * r, 0.5 * r, 0.56 * r, 0, 0.95 * r);
    c.closePath();
  }
  function cross(c, x, y, s, col) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.fillStyle = col;
    c.beginPath();
    [[-0.1, -0.1], [-0.15, -0.62], [0.15, -0.62], [0.1, -0.1], [0.5, -0.15], [0.5, 0.15], [0.1, 0.1], [0.17, 0.98], [-0.17, 0.98], [-0.1, 0.1], [-0.5, 0.15], [-0.5, -0.15]].forEach((p) => c.lineTo(p[0], p[1] - 0.1));
    c.closePath();
    c.fill();
    c.restore();
  }
  function heart(c, x, y, r, a, col, k = 1) {
    if (r < 1) return;
    const face = mix(mix(col, "#25318a", 0.72), col, k), side = mix(face, "#101426", 0.42), cs = Math.cos(a), dx = Math.sin(a) * r * 0.34;
    c.save();
    c.translate(x, y);
    c.fillStyle = side;
    for (let i = 10; i >= 0; i--) {
      c.save();
      c.translate(-dx * (i / 10) + dx / 2, r * 0.02);
      c.scale(cs, 1);
      heartPath(c, r);
      c.fill();
      c.restore();
    }
    c.translate(dx / 2, 0);
    c.scale(cs, 1);
    heartPath(c, r);
    c.fillStyle = face;
    c.fill();
    c.save();
    c.clip();
    c.fillStyle = mix(face, "#101426", 0.16);
    c.beginPath();
    c.ellipse(-r * 0.32, -r * 0.34, r * 1.32, r * 1.2, 0.5, 0, 7);
    c.rect(r * 2, -r * 2, -r * 4, r * 4);
    c.fill("evenodd");
    c.strokeStyle = "#fff";
    c.globalAlpha = 0.25 + 0.5 * k;
    c.lineCap = "round";
    c.lineWidth = r * 0.09;
    c.beginPath();
    c.arc(-r * 0.5, -r * 0.34, r * 0.33, Math.PI * 1.02, Math.PI * 1.5);
    c.stroke();
    c.restore();
    cross(c, 0, r * 0.02, r * 0.44, mix("#7f8ad0", "#ffffff", k));
    c.restore();
  }
  function church(c, x, y, s, lit, wall = "#fff4d6", dome = "#1b3be0") {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    const sh = mix(wall, "#4a3a7a", 0.22), win = mix(mix(dome, "#101426", 0.5), "#ffd21f", lit), dk = mix(dome, "#101426", 0.32);
    const arch = (cx, b, w, h, f) => {
      c.fillStyle = f;
      c.beginPath();
      c.moveTo(cx - w / 2, b);
      c.lineTo(cx - w / 2, b - h + w / 2);
      c.arc(cx, b - h + w / 2, w / 2, Math.PI, 0);
      c.lineTo(cx + w / 2, b);
      c.fill();
    };
    const box = (l, t, w, h, k) => {
      c.fillStyle = wall;
      c.fillRect(l, t, w, h);
      c.fillStyle = sh;
      c.fillRect(l + w * (1 - k), t, w * k, h);
    };
    const cup = (cx, b, w, h) => {
      const p = () => {
        c.beginPath();
        c.moveTo(cx - w / 2, b);
        c.bezierCurveTo(cx - w * 0.56, b - h * 0.62, cx - w * 0.22, b - h * 0.86, cx, b - h);
        c.bezierCurveTo(cx + w * 0.22, b - h * 0.86, cx + w * 0.56, b - h * 0.62, cx + w / 2, b);
        c.closePath();
      };
      p();
      c.fillStyle = dome;
      c.fill();
      c.save();
      c.clip();
      c.fillStyle = dk;
      c.beginPath();
      c.ellipse(cx + w * 0.5, b - h * 0.3, w * 0.36, h, 0, 0, 7);
      c.fill();
      c.restore();
    };
    box(-0.42, -0.36, 0.84, 0.36, 0.1);
    for (const d of [-1, 1]) {
      box(d * 0.37 - 0.085, -0.66, 0.17, 0.66, 0.3);
      c.fillStyle = sh;
      c.fillRect(d * 0.37 - 0.1, -0.67, 0.2, 0.022);
      c.fillRect(d * 0.37 - 0.1, -0.42, 0.2, 0.018);
      arch(d * 0.37, -0.47, 0.075, 0.14, win);
      arch(d * 0.37, -0.16, 0.06, 0.15, win);
      cup(d * 0.37, -0.67, 0.17, 0.13);
      cross(c, d * 0.37, -0.855, 0.062, "#fff");
    }
    c.fillStyle = wall;
    c.beginPath();
    c.moveTo(-0.285, -0.36);
    c.lineTo(0, -0.47);
    c.lineTo(0.285, -0.36);
    c.fill();
    box(-0.17, -0.56, 0.34, 0.14, 0.26);
    for (const i of [-1, 0, 1]) arch(i * 0.1, -0.45, 0.05, 0.085, win);
    c.fillStyle = sh;
    c.fillRect(-0.19, -0.57, 0.38, 0.02);
    cup(0, -0.57, 0.36, 0.25);
    cross(c, 0, -0.89, 0.095, "#fff");
    arch(0, 0, 0.17, 0.25, dk);
    arch(0, 0, 0.12, 0.21, win);
    for (const d of [-1, 1]) {
      arch(d * 0.17, -0.1, 0.07, 0.16, win);
    }
    c.restore();
  }
  function lamps(c, w, y, sag, n, k, s, t) {
    const at = (u) => {
      const m = u * 2 % 1;
      return [u * w, y + sag * 4 * m * (1 - m)];
    };
    c.strokeStyle = "#0c1238";
    c.lineWidth = s * 0.12;
    c.beginPath();
    for (let i = 0; i <= 60; i++) c.lineTo(...at(Math.min(0.9999, i / 60)));
    c.stroke();
    const cs = ["#ffd21f", "#ffffff", "#ff8a80"];
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n, [x, yy] = at(u), on = (i + 1) / n <= k + 1e-3;
      if (on) {
        c.fillStyle = cs[i % 3];
        c.globalAlpha = 0.24;
        c.beginPath();
        c.arc(x, yy + s * 0.7, s * (1.35 + 0.12 * Math.sin(t * 5 + i)), 0, 7);
        c.fill();
        c.globalAlpha = 1;
      }
      c.fillStyle = "#0c1238";
      c.fillRect(x - s * 0.16, yy - s * 0.06, s * 0.32, s * 0.34);
      c.fillStyle = on ? cs[i % 3] : "#4a5596";
      c.beginPath();
      c.ellipse(x, yy + s * 0.72, s * 0.42, s * 0.54, 0, 0, 7);
      c.fill();
    }
  }
  function confetti(c, w, h, t, n, cols) {
    for (let i = 0; i < n; i++) {
      const a = rnd(i), b = rnd(i + 400), v = 0.32 + 0.4 * rnd(i + 90), y = -0.15 * h + (t * v - b * 0.55) * h;
      if (y < -20 || y > h) continue;
      c.save();
      c.translate(a * w + Math.sin(t * 2 + i) * w * 0.03, y);
      c.rotate(t * 3 * (a - 0.5) * 3 + i);
      c.fillStyle = cols[i % cols.length];
      const s = Math.min(w, h) * 0.022;
      c.fillRect(-s * 0.7, -s * 0.35 * Math.abs(Math.cos(t * 4 + i)), s * 1.4, s * 0.8 * Math.abs(Math.cos(t * 4 + i)) + 1);
      c.restore();
    }
  }
  function balloon(c, x, y, r, t, col) {
    c.save();
    c.translate(x + Math.sin(t * 1.3 + x) * r * 0.2, y + Math.cos(t * 1.1 + x) * r * 0.2);
    c.strokeStyle = "#101426";
    c.lineWidth = r * 0.05;
    c.beginPath();
    c.moveTo(0, r * 1.15);
    c.quadraticCurveTo(r * 0.4, r * 2, -r * 0.1, r * 2.9);
    c.stroke();
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(-r * 0.14, r * 1.3);
    c.lineTo(0, r * 1.05);
    c.lineTo(r * 0.14, r * 1.3);
    c.fill();
    c.beginPath();
    c.ellipse(0, 0, r * 0.88, r * 1.12, 0, 0, 7);
    c.fill();
    c.save();
    c.clip();
    c.fillStyle = "rgba(16,20,60,.16)";
    c.beginPath();
    c.ellipse(-r * 0.22, -r * 0.2, r * 0.98, r * 1.2, 0, 0, 7);
    c.rect(r * 2, -r * 2, -r * 4, r * 4);
    c.fill("evenodd");
    c.restore();
    c.fillStyle = "rgba(255,255,255,.6)";
    c.beginPath();
    c.ellipse(-r * 0.38, -r * 0.5, r * 0.13, r * 0.25, 0.5, 0, 7);
    c.fill();
    c.restore();
  }
  self.Scene = { heart, church, lamps, confetti, balloon, cross, rays, coil, crowd, flag, mix, lum, rnd };
})();
