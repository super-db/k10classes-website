// Cinema-Grade Animated Chemistry Motion Graphics for KBC Class 9 Chemistry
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
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.48, 8, w * 0.5, h * 0.5, w * 0.65);
    bg.addColorStop(0, "rgba(24, 38, 98, 0.92)");
    bg.addColorStop(1, "rgba(5, 8, 25, 0.98)");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle moving grid
    ctx.strokeStyle = "rgba(56, 189, 248, 0.08)";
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

  function drawHudLabel(ctx, text, x, y, color = "#f5d061") {
    ctx.save();
    ctx.font = "700 10.5px 'Plus Jakarta Sans', system-ui, sans-serif";
    const m = ctx.measureText(text).width;
    ctx.fillStyle = "rgba(5, 8, 25, 0.78)";
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(x - 6, y - 11, m + 12, 16, 6);
    ctx.fill();
    ctx.stroke();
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

      if (type === "thomson_model") {
        const cx = w / 2, cy = h / 2 - 4, r = 50;
        const sphere = ctx.createRadialGradient(cx - 16, cy - 16, 6, cx, cy, r);
        sphere.addColorStop(0, "rgba(251, 113, 133, 0.78)");
        sphere.addColorStop(0.7, "rgba(225, 29, 72, 0.35)");
        sphere.addColorStop(1, "rgba(159, 18, 57, 0.12)");
        ctx.save();
        ctx.shadowColor = "#fb7185";
        ctx.shadowBlur = 18;
        ctx.fillStyle = sphere;
        ctx.strokeStyle = "rgba(253, 164, 175, 0.85)";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();

        [[-22,-18],[18,-22],[0,0],[-24,18],[22,16],[4,-30],[-2,30]].forEach(([ex, ey], i) => {
          const x = cx + ex + Math.sin(t * 2 + i) * 2;
          const y = cy + ey + Math.cos(t * 2 + i) * 2;
          drawGlowOrb(ctx, x, y, 6.5, "#38bdf8", 10);
          ctx.fillStyle = "#04101f";
          ctx.font = "800 10px sans-serif";
          ctx.fillText("−", x - 3, y + 3.5);
        });
        drawHudLabel(ctx, "Thomson Plum Pudding: (+) sphere + (−) e⁻", 88, 144, "#fda4af");
      } else if (type === "rutherford_gold_foil") {
        const nx = 240, ny = h / 2;
        // Foil sheet line
        ctx.strokeStyle = "rgba(245, 208, 97, 0.55)";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(nx, 14); ctx.lineTo(nx, h - 14); ctx.stroke();

        // Nucleus glow
        drawGlowOrb(ctx, nx, ny, 9, "#f5d061", 22);
        drawHudLabel(ctx, "Gold Nucleus (+)", nx - 44, ny + 30, "#f5d061");

        // Alpha beam with trails
        [28, 50, 106, 128].forEach((y, i) => {
          const px = ((t * 115 + i * 24) % 340) + 22;
          const grad = ctx.createLinearGradient(px - 36, y, px, y);
          grad.addColorStop(0, "rgba(56, 189, 248, 0)");
          grad.addColorStop(1, "rgba(56, 189, 248, 0.95)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(Math.max(16, px - 36), y); ctx.lineTo(px, y); ctx.stroke();
          drawGlowOrb(ctx, px, y, 3.8, "#38bdf8", 9);
        });
        // Deflected/bounced alpha ray
        const cyc = (t * 115) % 340;
        const bx = cyc < 200 ? 22 + cyc : 422 - cyc;
        drawGlowOrb(ctx, Math.max(20, bx), ny, 4.8, "#f87171", 14);
        drawHudLabel(ctx, "α-Ray Scattering", 18, 22, "#7dd3fc");
      } else if (type === "bohr_shells") {
        const cx = w / 2 - 25, cy = h / 2;
        drawGlowOrb(ctx, cx, cy, 10, "#f5d061", 20);
        [25, 44, 62].forEach((r, idx) => {
          const col = idx === 0 ? "#f5d061" : idx === 1 ? "#38bdf8" : "#34d399";
          ctx.strokeStyle = "rgba(226, 232, 240, 0.35)";
          ctx.lineWidth = 1.6;
          ctx.setLineDash([4, 3]);
          ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
          ctx.setLineDash([]);
          const count = idx === 0 ? 2 : idx === 1 ? 4 : 3;
          for (let i = 0; i < count; i++) {
            const ang = t * (1.8 - idx * 0.4) + (i * Math.PI * 2) / count;
            drawGlowOrb(ctx, cx + r * Math.cos(ang), cy + r * Math.sin(ang), 4.2, col, 10);
          }
        });
        drawHudLabel(ctx, "K = 2  |  L = 8  |  M = 18", cx + 72, cy - 6, "#6ee7b7");
        drawHudLabel(ctx, "Bohr–Bury: 2n²", cx + 88, cy + 18, "#f5d061");
      } else if (type === "isotope_hydrogen") {
        const labels = ["Protium (¹₁H)", "Deuterium (²₁H)", "Tritium (³₁H)"];
        const neutrons = [0, 1, 2];
        [80, 200, 320].forEach((cx, i) => {
          const cy = 68;
          ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
          ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.arc(cx, cy, 34, 0, Math.PI * 2); ctx.stroke();
          const ang = t * 2.2 + i;
          drawGlowOrb(ctx, cx + 34 * Math.cos(ang), cy + 34 * Math.sin(ang), 4, "#38bdf8", 10);
          drawGlowOrb(ctx, cx - (neutrons[i] > 0 ? 5 : 0), cy, 6.5, "#f87171", 10);
          for (let n = 0; n < neutrons[i]; n++) {
            drawGlowOrb(ctx, cx + 6, cy + (n === 0 ? -5 : 6), 5.8, "#34d399", 10);
          }
          drawHudLabel(ctx, labels[i], cx - 38, 130, "#e2e8f0");
        });
      } else if (type === "conservation_flask") {
        const cx = 200;
        const br = 17 + ((Math.sin(t * 1.1) + 1) / 2) * 11;
        ctx.save();
        ctx.shadowColor = "#34d399";
        ctx.shadowBlur = 14;
        ctx.fillStyle = "rgba(52, 211, 153, 0.45)";
        ctx.strokeStyle = "#6ee7b7";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(cx, 38 - (br - 17) * 0.4, br, br * 1.15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
        // Flask
        ctx.fillStyle = "rgba(56, 189, 248, 0.22)";
        ctx.beginPath();
        ctx.moveTo(cx - 26, 98); ctx.lineTo(cx + 26, 98); ctx.lineTo(cx + 38, 118); ctx.lineTo(cx - 38, 118); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(cx - 10, 56); ctx.lineTo(cx - 10, 72); ctx.lineTo(cx - 40, 118);
        ctx.lineTo(cx + 40, 118); ctx.lineTo(cx + 10, 72); ctx.lineTo(cx + 10, 56); ctx.stroke();
        // Rising bubbles
        for (let i = 0; i < 6; i++) {
          const by = 114 - ((t * 36 + i * 16) % 62);
          ctx.fillStyle = "rgba(255,255,255,0.65)";
          ctx.beginPath(); ctx.arc(cx + Math.sin(t * 3 + i) * 12, by, 2.5, 0, Math.PI * 2); ctx.fill();
        }
        drawHudLabel(ctx, "22.512 g (Before) = 22.512 g (After)", 104, 143, "#f5d061");
      } else if (type === "covalent_water") {
        const cx = 200, cy = 80;
        ctx.strokeStyle = "rgba(245, 208, 97, 0.6)";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, 34, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx - 48, cy + 16, 22, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx + 48, cy + 16, 22, 0, Math.PI * 2); ctx.stroke();
        drawGlowOrb(ctx, cx, cy, 12, "#f87171", 16);
        drawGlowOrb(ctx, cx - 48, cy + 16, 8, "#38bdf8", 12);
        drawGlowOrb(ctx, cx + 48, cy + 16, 8, "#38bdf8", 12);
        ctx.fillStyle = "#ffffff";
        ctx.font = "800 12px sans-serif";
        ctx.fillText("O", cx - 5, cy + 4);
        ctx.fillText("H", cx - 53, cy + 20);
        ctx.fillText("H", cx + 43, cy + 20);
        const pulse = Math.sin(t * 3) * 3;
        drawGlowOrb(ctx, cx - 28, cy + 10 + pulse, 4, "#f5d061", 10);
        drawGlowOrb(ctx, cx + 28, cy + 10 - pulse, 4, "#f5d061", 10);
        drawHudLabel(ctx, "H₂O — Shared Electron Pairs", 118, 22, "#f5d061");
      } else if (type === "ionic_nacl") {
        const lx = 120, rx = 280, cy = 74;
        ctx.strokeStyle = "rgba(245, 208, 97, 0.55)";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(lx, cy, 30, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.55)";
        ctx.beginPath(); ctx.arc(rx, cy, 34, 0, Math.PI * 2); ctx.stroke();
        drawGlowOrb(ctx, lx, cy, 16, "#f59e0b", 14);
        drawGlowOrb(ctx, rx, cy, 18, "#38bdf8", 14);
        ctx.fillStyle = "#04101f";
        ctx.font = "800 12px sans-serif";
        ctx.fillText("Na⁺", lx - 10, cy + 4);
        ctx.fillText("Cl⁻", rx - 9, cy + 4);
        const prog = (Math.sin(t * 1.6) + 1) / 2;
        const ex = lx + 30 + prog * 100;
        const ey = cy - Math.sin(prog * Math.PI) * 34;
        drawGlowOrb(ctx, ex, ey, 5.5, "#34d399", 14);
        drawHudLabel(ctx, "Electron Transfer: Na → Cl", 122, 138, "#6ee7b7");
      } else if (type === "conductivity_cell") {
        ctx.fillStyle = "rgba(56, 189, 248, 0.2)";
        ctx.fillRect(126, 66, 148, 66);
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 2.5;
        ctx.strokeRect(126, 56, 148, 76);
        ctx.fillStyle = "#94a3b8";
        ctx.fillRect(156, 42, 10, 78);
        ctx.fillRect(234, 42, 10, 78);
        const glow = 12 + ((Math.sin(t * 4) + 1) / 2) * 14;
        drawGlowOrb(ctx, 200, 26, 10, "#f5d061", glow);
        ctx.strokeStyle = "#f5d061";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(161, 42); ctx.lineTo(161, 26); ctx.lineTo(190, 26); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(239, 42); ctx.lineTo(239, 26); ctx.lineTo(210, 26); ctx.stroke();
        const dx = Math.sin(t * 2.2) * 18;
        drawGlowOrb(ctx, 186 + dx, 88, 5, "#34d399", 10);
        drawGlowOrb(ctx, 214 - dx, 110, 5, "#f87171", 10);
        drawHudLabel(ctx, "Free Ions Conduct Current!", 126, 147, "#7dd3fc");
      }

      animId = requestAnimationFrame(loop);
    }

    loop();
  }

  window.KBC_VISUALS = { renderVisual, stopVisual };
})();
