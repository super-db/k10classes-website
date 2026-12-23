// High-Quality Animated Physics Visuals for KBC Class 9 Physics v2.0
(function () {
  let animId = null;

  function stopVisual() {
    if (animId) {
      cancelAnimationFrame(animId);
      animId = null;
    }
  }

  function setupCanvas(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const w = 360;
    const h = 150;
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

  function drawArrow(ctx, x1, y1, x2, y2, color, width = 2.2) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 8 * Math.cos(angle - Math.PI / 6), y2 - 8 * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - 8 * Math.cos(angle + Math.PI / 6), y2 - 8 * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function renderVisual(canvas, type) {
    stopVisual();
    if (!canvas || !type) return;
    const { ctx, w, h } = setupCanvas(canvas);
    let t = 0;

    function loop() {
      t += 0.025;
      ctx.clearRect(0, 0, w, h);

      // Subtle dark studio grid
      ctx.strokeStyle = "rgba(212, 175, 55, 0.08)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += 30) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y <= h; y += 30) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      if (type === "circular_motion") {
        const cx = w / 2, cy = h / 2, r = 48;
        ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);

        const px = cx + r * Math.cos(t);
        const py = cy + r * Math.sin(t);
        // Tangent velocity vector
        const tx = px - 36 * Math.sin(t);
        const ty = py + 36 * Math.cos(t);
        drawArrow(ctx, px, py, tx, ty, "#f5d061", 2.5);
        // Centripetal arrow
        drawArrow(ctx, px, py, cx + (px - cx) * 0.45, cy + (py - cy) * 0.45, "#38bdf8", 1.8);

        ctx.fillStyle = "#f5d061";
        ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#cbd5e1";
        ctx.font = "600 11px sans-serif";
        ctx.fillText("v (tangent)", tx - 22, ty - 8);
      } else if (type === "uniform_graph") {
        const ox = 50, oy = 125, gx = 290, gy = 25;
        drawArrow(ctx, ox, oy, gx, oy, "#94a3b8", 1.6);
        drawArrow(ctx, ox, oy, ox, gy, "#94a3b8", 1.6);
        ctx.fillStyle = "#94a3b8";
        ctx.font = "600 11px sans-serif";
        ctx.fillText("Time (t)", gx - 38, oy + 16);
        ctx.fillText("Distance (s)", ox - 42, gy + 4);

        const prog = (Math.sin(t * 0.9) + 1) / 2;
        const ex = ox + 20 + prog * 190;
        const ey = oy - 12 - prog * 78;
        ctx.strokeStyle = "#f5d061";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ex, ey); ctx.stroke();
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath(); ctx.arc(ex, ey, 5.5, 0, Math.PI * 2); ctx.fill();
      } else if (type === "vt_area") {
        const ox = 50, oy = 122, gx = 300, gy = 25;
        const prog = (Math.sin(t * 0.8) + 1) / 2;
        const wSweep = 40 + prog * 180;
        ctx.fillStyle = "rgba(56, 189, 248, 0.25)";
        ctx.fillRect(ox, 55, wSweep, oy - 55);
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(ox, 55); ctx.lineTo(ox + wSweep, 55); ctx.stroke();
        drawArrow(ctx, ox, oy, gx, oy, "#94a3b8", 1.6);
        drawArrow(ctx, ox, oy, ox, gy, "#94a3b8", 1.6);
        ctx.fillStyle = "#f5d061";
        ctx.font = "700 11px sans-serif";
        ctx.fillText("Area = v × t", ox + 55, 93);
      } else if (type === "rocket_thrust") {
        const ry = 76 - Math.sin(t * 2) * 8;
        const rx = w / 2;
        // Exhaust particles
        for (let i = 0; i < 8; i++) {
          const py = ry + 26 + ((t * 50 + i * 9) % 42);
          const px = rx + Math.sin(i * 2.1 + t * 5) * 8;
          ctx.fillStyle = i % 2 === 0 ? "rgba(245, 158, 11, 0.85)" : "rgba(239, 68, 68, 0.7)";
          ctx.beginPath(); ctx.arc(px, py, 3.5, 0, Math.PI * 2); ctx.fill();
        }
        // Rocket body
        ctx.fillStyle = "#e2e8f0";
        ctx.beginPath();
        ctx.moveTo(rx, ry - 32);
        ctx.lineTo(rx + 14, ry + 18);
        ctx.lineTo(rx - 14, ry + 18);
        ctx.closePath();
        ctx.fill();
        drawArrow(ctx, rx + 36, ry + 10, rx + 36, ry - 26, "#34d399", 2.4);
        drawArrow(ctx, rx - 36, ry - 10, rx - 36, ry + 26, "#f87171", 2.4);
        ctx.fillStyle = "#cbd5e1";
        ctx.font = "600 10px sans-serif";
        ctx.fillText("Reaction ↑", rx + 44, ry - 6);
        ctx.fillText("Action ↓", rx - 82, ry + 14);
      } else if (type === "frictionless_slide") {
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(25, 112); ctx.lineTo(w - 25, 112); ctx.stroke();
        const bx = ((t * 55) % (w - 90)) + 25;
        ctx.fillStyle = "#f5d061";
        ctx.fillRect(bx, 76, 44, 34);
        drawArrow(ctx, bx + 48, 93, bx + 84, 93, "#34d399", 2.2);
        ctx.fillStyle = "#cbd5e1";
        ctx.font = "700 11px sans-serif";
        ctx.fillText("v = constant (Frictionless)", 110, 42);
      } else if (type === "sprinkler_spin") {
        const cx = w / 2, cy = h / 2;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * 1.8);
        ctx.strokeStyle = "#f5d061";
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(-42, 0); ctx.lineTo(42, 0); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, -42); ctx.lineTo(0, 42); ctx.stroke();
        // Water droplets
        ctx.fillStyle = "#38bdf8";
        [ [44, -10], [-44, 10], [10, 44], [-10, -44] ].forEach(([dx, dy]) => {
          ctx.beginPath(); ctx.arc(dx, dy, 3.5, 0, Math.PI * 2); ctx.fill();
        });
        ctx.restore();
        ctx.fillStyle = "#f5d061";
        ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill();
      } else if (type === "free_fall_energy") {
        const frac = (Math.sin(t * 1.1) + 1) / 2; // 0 top, 1 bottom
        const y = 26 + frac * 90;
        ctx.fillStyle = "#f5d061";
        ctx.beginPath(); ctx.arc(95, y, 11, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#94a3b8";
        ctx.beginPath(); ctx.moveTo(45, 130); ctx.lineTo(145, 130); ctx.stroke();
        // PE & KE Bars
        const peH = (1 - frac) * 85;
        const keH = frac * 85;
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(205, 120 - peH, 28, peH);
        ctx.fillStyle = "#34d399";
        ctx.fillRect(260, 120 - keH, 28, keH);
        ctx.fillStyle = "#e2e8f0";
        ctx.font = "700 11px sans-serif";
        ctx.fillText("PE", 211, 136);
        ctx.fillText("KE", 266, 136);
        ctx.fillText("PE + KE = Constant", 195, 24);
      } else if (type === "lever_diagram") {
        const tilt = Math.sin(t * 1.4) * 0.14;
        ctx.save();
        ctx.translate(90, 112);
        // Fulcrum triangle
        ctx.fillStyle = "#f5d061";
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-14, 22); ctx.lineTo(14, 22); ctx.closePath(); ctx.fill();
        ctx.rotate(tilt);
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(-10, -4); ctx.lineTo(190, -4); ctx.stroke();
        // Load in middle
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(65, -34, 32, 28);
        drawArrow(ctx, 175, -36, 175, -8, "#34d399", 2.4);
        ctx.restore();
        ctx.fillStyle = "#cbd5e1";
        ctx.font = "600 11px sans-serif";
        ctx.fillText("Fulcrum — Load — Effort", 115, 26);
      } else if (type === "movable_pulley") {
        const py = 72 + Math.sin(t * 1.5) * 14;
        const cx = w / 2;
        // Ceiling anchor
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx - 50, 16); ctx.lineTo(cx + 50, 16); ctx.stroke();
        // Rope segments
        ctx.strokeStyle = "#f5d061";
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(cx - 22, 16); ctx.lineTo(cx - 22, py); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx + 22, py); ctx.lineTo(cx + 22, 24); ctx.stroke();
        drawArrow(ctx, cx + 22, 34, cx + 22, 12, "#34d399", 2.2);
        // Pulley wheel
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(cx, py, 22, 0, Math.PI * 2); ctx.stroke();
        // Hanging load
        ctx.fillStyle = "#f5d061";
        ctx.fillRect(cx - 18, py + 26, 36, 26);
        ctx.fillStyle = "#0f172a";
        ctx.font = "800 10px sans-serif";
        ctx.fillText("LOAD", cx - 13, py + 43);
      }

      animId = requestAnimationFrame(loop);
    }

    loop();
  }

  window.KBC_VISUALS = { renderVisual, stopVisual };
})();
