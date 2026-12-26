// Cinema-Grade Animated Physics Motion Graphics for KBC Class 9 Physics v2.0
(function () {
  let animId = null;

  function stopVisual() {
    if (animId) {
      cancelAnimationFrame(animId);
      animId = null;
    }
  }

  function setupCanvas(canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = 400;
    const h = 156;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = "100%";
    canvas.style.maxWidth = w + "px";
    canvas.style.height = "auto";
    canvas.style.aspectRatio = w + " / " + h;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    return { ctx, w, h };
  }

  function drawBackdrop(ctx, w, h, t) {
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.45, 8, w * 0.5, h * 0.5, w * 0.65);
    bg.addColorStop(0, "rgba(24, 38, 98, 0.92)");
    bg.addColorStop(1, "rgba(5, 8, 25, 0.98)");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(212, 175, 55, 0.08)";
    ctx.lineWidth = 1;
    const shift = (t * 8) % 28;
    for (let x = shift - 28; x <= w; x += 28) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y <= h; y += 28) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
  }

  function drawGlowOrb(ctx, x, y, r, color, glow = 12) {
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = glow;
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(0.4, color);
    g.addColorStop(1, "rgba(0,0,0,0.2)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, width = 2.4) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = 8;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 8 * Math.cos(angle - Math.PI / 6), y2 - 8 * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - 8 * Math.cos(angle + Math.PI / 6), y2 - 8 * Math.sin(angle + Math.PI / 6));
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function drawHudLabel(ctx, text, x, y, color = "#f5d061") {
    ctx.save();
    ctx.font = "700 10.5px 'Plus Jakarta Sans', system-ui, sans-serif";
    const m = ctx.measureText(text).width;
    ctx.fillStyle = "rgba(5, 8, 25, 0.78)";
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.roundRect(x - 6, y - 11, m + 12, 16, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = color;
    ctx.fillText(text, x, y + 1);
    ctx.restore();
  }

  function renderVisual(canvas, type) {
    stopVisual();
    if (!canvas || !type) return;
    const { ctx, w, h } = setupCanvas(canvas);
    let t = 0;

    function loop() {
      t += 0.028;
      drawBackdrop(ctx, w, h, t);

      if (type === "circular_motion") {
        const cx = w / 2, cy = h / 2, r = 50;
        ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        const px = cx + r * Math.cos(t);
        const py = cy + r * Math.sin(t);
        const tx = px - 38 * Math.sin(t);
        const ty = py + 38 * Math.cos(t);
        drawArrow(ctx, px, py, tx, ty, "#f5d061", 2.6);
        drawArrow(ctx, px, py, cx + (px - cx) * 0.42, cy + (py - cy) * 0.42, "#38bdf8", 2);
        drawGlowOrb(ctx, px, py, 7, "#f5d061", 16);
        drawHudLabel(ctx, "Tangent Velocity (v)", 18, 22, "#f5d061");
      } else if (type === "uniform_graph") {
        const ox = 56, oy = 128, gx = 328, gy = 22;
        drawArrow(ctx, ox, oy, gx, oy, "#94a3b8", 1.8);
        drawArrow(ctx, ox, oy, ox, gy, "#94a3b8", 1.8);
        const prog = (Math.sin(t * 0.9) + 1) / 2;
        const ex = ox + 20 + prog * 220;
        const ey = oy - 12 - prog * 82;
        ctx.save();
        ctx.shadowColor = "#f5d061";
        ctx.shadowBlur = 10;
        ctx.strokeStyle = "#f5d061";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ex, ey); ctx.stroke();
        ctx.restore();
        drawGlowOrb(ctx, ex, ey, 6, "#38bdf8", 14);
        drawHudLabel(ctx, "Uniform Slope = Constant Speed", 160, 26, "#f5d061");
      } else if (type === "vt_area") {
        const ox = 56, oy = 126, gx = 330, gy = 22;
        const prog = (Math.sin(t * 0.8) + 1) / 2;
        const wSweep = 48 + prog * 195;
        const areaGrad = ctx.createLinearGradient(0, 52, 0, oy);
        areaGrad.addColorStop(0, "rgba(56, 189, 248, 0.45)");
        areaGrad.addColorStop(1, "rgba(56, 189, 248, 0.08)");
        ctx.fillStyle = areaGrad;
        ctx.fillRect(ox, 52, wSweep, oy - 52);
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(ox, 52); ctx.lineTo(ox + wSweep, 52); ctx.stroke();
        drawArrow(ctx, ox, oy, gx, oy, "#94a3b8", 1.8);
        drawArrow(ctx, ox, oy, ox, gy, "#94a3b8", 1.8);
        drawHudLabel(ctx, "Area = v × t = Displacement", 112, 92, "#f5d061");
      } else if (type === "rocket_thrust") {
        const ry = 76 - Math.sin(t * 2.2) * 8;
        const rx = w / 2;
        for (let i = 0; i < 10; i++) {
          const py = ry + 24 + ((t * 60 + i * 8) % 44);
          const px = rx + Math.sin(i * 2.3 + t * 6) * 9;
          drawGlowOrb(ctx, px, py, 3.8, i % 2 === 0 ? "#f59e0b" : "#ef4444", 10);
        }
        ctx.save();
        ctx.shadowColor = "#e2e8f0";
        ctx.shadowBlur = 10;
        ctx.fillStyle = "#f1f5f9";
        ctx.beginPath(); ctx.moveTo(rx, ry - 34); ctx.lineTo(rx + 15, ry + 18); ctx.lineTo(rx - 15, ry + 18); ctx.closePath(); ctx.fill();
        ctx.restore();
        drawArrow(ctx, rx + 36, ry + 12, rx + 36, ry - 28, "#34d399", 2.6);
        drawArrow(ctx, rx - 36, ry - 12, rx - 36, ry + 28, "#f87171", 2.6);
        drawHudLabel(ctx, "Reaction ↑", rx + 46, ry - 8, "#6ee7b7");
        drawHudLabel(ctx, "Action ↓", rx - 104, ry + 14, "#fca5a5");
      } else if (type === "frictionless_slide") {
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(24, 114); ctx.lineTo(w - 24, 114); ctx.stroke();
        const bx = ((t * 65) % (w - 96)) + 24;
        ctx.save();
        ctx.shadowColor = "#f5d061";
        ctx.shadowBlur = 12;
        ctx.fillStyle = "#f5d061";
        ctx.fillRect(bx, 76, 46, 36);
        ctx.restore();
        drawArrow(ctx, bx + 50, 94, bx + 92, 94, "#34d399", 2.6);
        drawHudLabel(ctx, "Frictionless: F_net = 0 N, v = const", 98, 36, "#7dd3fc");
      } else if (type === "sprinkler_spin") {
        const cx = w / 2, cy = h / 2;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * 2);
        ctx.strokeStyle = "#f5d061";
        ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.moveTo(-44, 0); ctx.lineTo(44, 0); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, -44); ctx.lineTo(0, 44); ctx.stroke();
        [[46,-12],[-46,12],[12,46],[-12,-46]].forEach(([dx, dy]) => drawGlowOrb(ctx, dx, dy, 4, "#38bdf8", 12));
        ctx.restore();
        drawGlowOrb(ctx, cx, cy, 7, "#f5d061", 14);
        drawHudLabel(ctx, "Action–Reaction Spin", 18, 22, "#7dd3fc");
      } else if (type === "free_fall_energy") {
        const frac = (Math.sin(t * 1.2) + 1) / 2;
        const y = 26 + frac * 92;
        drawGlowOrb(ctx, 105, y, 12, "#f5d061", 16);
        ctx.strokeStyle = "#94a3b8";
        ctx.beginPath(); ctx.moveTo(50, 134); ctx.lineTo(160, 134); ctx.stroke();
        const peH = (1 - frac) * 86;
        const keH = frac * 86;
        ctx.fillStyle = "#38bdf8"; ctx.fillRect(225, 122 - peH, 30, peH);
        ctx.fillStyle = "#34d399"; ctx.fillRect(285, 122 - keH, 30, keH);
        drawHudLabel(ctx, "PE", 229, 140, "#7dd3fc");
        drawHudLabel(ctx, "KE", 289, 140, "#6ee7b7");
        drawHudLabel(ctx, "PE + KE = Constant", 214, 24, "#f5d061");
      } else if (type === "lever_diagram") {
        const tilt = Math.sin(t * 1.5) * 0.14;
        ctx.save();
        ctx.translate(92, 114);
        ctx.fillStyle = "#f5d061";
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-14, 22); ctx.lineTo(14, 22); ctx.closePath(); ctx.fill();
        ctx.rotate(tilt);
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(-10, -4); ctx.lineTo(220, -4); ctx.stroke();
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(72, -34, 34, 28);
        drawArrow(ctx, 200, -38, 200, -8, "#34d399", 2.6);
        ctx.restore();
        drawHudLabel(ctx, "Class-2: Fulcrum — Load — Effort", 122, 24, "#f5d061");
      } else if (type === "movable_pulley") {
        const py = 74 + Math.sin(t * 1.6) * 14;
        const cx = w / 2;
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx - 56, 16); ctx.lineTo(cx + 56, 16); ctx.stroke();
        ctx.strokeStyle = "#f5d061"; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(cx - 24, 16); ctx.lineTo(cx - 24, py); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx + 24, py); ctx.lineTo(cx + 24, 22); ctx.stroke();
        drawArrow(ctx, cx + 24, 36, cx + 24, 12, "#34d399", 2.4);
        ctx.save();
        ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 12;
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(cx, py, 24, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
        ctx.fillStyle = "#f5d061"; ctx.fillRect(cx - 20, py + 28, 40, 26);
        ctx.fillStyle = "#04101f"; ctx.font = "800 10px sans-serif";
        ctx.fillText("LOAD", cx - 14, py + 45);
      }

      animId = requestAnimationFrame(loop);
    }

    loop();
  }

  window.KBC_VISUALS = { renderVisual, stopVisual };
})();
