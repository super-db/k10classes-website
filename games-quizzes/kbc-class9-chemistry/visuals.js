// High-Quality Animated Chemistry Visuals for KBC Class 9 Chemistry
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
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 8 * Math.cos(angle - Math.PI / 6), y2 - 8 * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - 8 * Math.cos(angle + Math.PI / 6), y2 - 8 * Math.sin(angle + Math.PI / 6));
    ctx.closePath(); ctx.fill();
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
      for (let x = 0; x <= w; x += 30) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 0; y <= h; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

      if (type === "thomson_model") {
        const cx = w / 2, cy = h / 2;
        ctx.fillStyle = "rgba(239, 68, 68, 0.32)";
        ctx.strokeStyle = "#f87171";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, 48, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        const electrons = [[-22,-18],[18,-22],[0,0],[-24,18],[22,16],[4,-30],[-2,30]];
        electrons.forEach(([ex, ey], i) => {
          const jx = Math.sin(t * 2 + i) * 1.8;
          const jy = Math.cos(t * 2 + i) * 1.8;
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath(); ctx.arc(cx + ex + jx, cy + ey + jy, 6, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#04101f";
          ctx.font = "800 10px sans-serif";
          ctx.fillText("−", cx + ex + jx - 3, cy + ey + jy + 3);
        });
        ctx.fillStyle = "#f5d061";
        ctx.font = "700 11px sans-serif";
        ctx.fillText("Positive sphere + embedded e⁻", 92, 139);
      } else if (type === "rutherford_gold_foil") {
        // Gold nucleus in centre
        const nx = 225, ny = h / 2;
        ctx.fillStyle = "rgba(245, 208, 97, 0.25)";
        ctx.beginPath(); ctx.arc(nx, ny, 16, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#f5d061";
        ctx.beginPath(); ctx.arc(nx, ny, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#cbd5e1";
        ctx.font = "700 10px sans-serif";
        ctx.fillText("Nucleus (+)", nx - 26, ny + 28);

        // Straight-through α-rays
        const px = ((t * 95) % 300) + 20;
        [32, 52, 98, 118].forEach((y) => {
          ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
          ctx.beginPath(); ctx.moveTo(20, y); ctx.lineTo(330, y); ctx.stroke();
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath(); ctx.arc(px, y, 3.5, 0, Math.PI * 2); ctx.fill();
        });
        // Bounced-back ray
        const bx = px < 210 ? px : 420 - px;
        ctx.fillStyle = "#f87171";
        ctx.beginPath(); ctx.arc(Math.max(20, bx), ny, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillText("α-particles", 24, 20);
      } else if (type === "bohr_shells") {
        const cx = w / 2, cy = h / 2;
        ctx.fillStyle = "#f5d061";
        ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();
        [24, 42, 60].forEach((r, idx) => {
          ctx.strokeStyle = "rgba(148, 163, 184, 0.45)";
          ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
          const count = idx === 0 ? 2 : idx === 1 ? 4 : 3;
          for (let i = 0; i < count; i++) {
            const ang = t * (1.5 - idx * 0.35) + (i * Math.PI * 2) / count;
            ctx.fillStyle = idx === 2 ? "#34d399" : "#38bdf8";
            ctx.beginPath(); ctx.arc(cx + r * Math.cos(ang), cy + r * Math.sin(ang), 4, 0, Math.PI * 2); ctx.fill();
          }
        });
        ctx.fillStyle = "#cbd5e1";
        ctx.font = "700 10px sans-serif";
        ctx.fillText("K (2)   L (8)   M (18)", cx + 68, cy + 4);
      } else if (type === "isotope_hydrogen") {
        const labels = ["Protium (¹₁H)", "Deuterium (²₁H)", "Tritium (³₁H)"];
        const neutrons = [0, 1, 2];
        [75, 180, 285].forEach((cx, i) => {
          const cy = 70;
          ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
          ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.arc(cx, cy, 32, 0, Math.PI * 2); ctx.stroke();
          // Orbiting electron
          const ang = t * 2 + i;
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath(); ctx.arc(cx + 32 * Math.cos(ang), cy + 32 * Math.sin(ang), 4, 0, Math.PI * 2); ctx.fill();
          // Proton (red)
          ctx.fillStyle = "#f87171";
          ctx.beginPath(); ctx.arc(cx - (neutrons[i] > 0 ? 4 : 0), cy, 6, 0, Math.PI * 2); ctx.fill();
          // Neutrons (green)
          for (let n = 0; n < neutrons[i]; n++) {
            ctx.fillStyle = "#34d399";
            ctx.beginPath(); ctx.arc(cx + 6, cy + (n === 0 ? -4 : 6), 5.5, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = "#e2e8f0";
          ctx.font = "700 10px sans-serif";
          ctx.fillText(labels[i], cx - 36, 124);
        });
      } else if (type === "conservation_flask") {
        const cx = 180;
        // Inflating balloon
        const br = 16 + ((Math.sin(t) + 1) / 2) * 10;
        ctx.fillStyle = "rgba(52, 211, 153, 0.55)";
        ctx.strokeStyle = "#34d399";
        ctx.beginPath(); ctx.ellipse(cx, 38 - (br - 16) * 0.4, br, br * 1.15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Flask
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(cx - 10, 56); ctx.lineTo(cx - 10, 72); ctx.lineTo(cx - 38, 118);
        ctx.lineTo(cx + 38, 118); ctx.lineTo(cx + 10, 72); ctx.lineTo(cx + 10, 56);
        ctx.stroke();
        // Digital scale readout
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(110, 120, 140, 22);
        ctx.fillStyle = "#f5d061";
        ctx.font = "800 11px monospace";
        ctx.fillText("22.512 g = 22.512 g", 118, 135);
      } else if (type === "covalent_water") {
        const cx = 180, cy = 78;
        ctx.strokeStyle = "rgba(245, 208, 97, 0.6)";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, 34, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx - 48, cy + 16, 22, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx + 48, cy + 16, 22, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "#e2e8f0";
        ctx.font = "800 13px sans-serif";
        ctx.fillText("O", cx - 5, cy + 5);
        ctx.fillText("H", cx - 53, cy + 21);
        ctx.fillText("H", cx + 43, cy + 21);
        const pulse = Math.sin(t * 3) * 2;
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath(); ctx.arc(cx - 28, cy + 10 + pulse, 4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 28, cy + 10 - pulse, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#f5d061";
        ctx.font = "700 11px sans-serif";
        ctx.fillText("Shared e⁻ pairs (H₂O)", 122, 24);
      } else if (type === "ionic_nacl") {
        const lx = 110, rx = 250, cy = 76;
        ctx.strokeStyle = "#f5d061";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(lx, cy, 30, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = "#38bdf8";
        ctx.beginPath(); ctx.arc(rx, cy, 34, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "#e2e8f0";
        ctx.font = "800 13px sans-serif";
        ctx.fillText("Na⁺", lx - 11, cy + 5);
        ctx.fillText("Cl⁻", rx - 11, cy + 5);
        // Transferring electron
        const prog = (Math.sin(t * 1.4) + 1) / 2;
        const ex = lx + 30 + prog * 80;
        const ey = cy - Math.sin(prog * Math.PI) * 28;
        ctx.fillStyle = "#34d399";
        ctx.beginPath(); ctx.arc(ex, ey, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#cbd5e1";
        ctx.font = "700 11px sans-serif";
        ctx.fillText("e⁻ transfer: Na → Cl", 125, 134);
      } else if (type === "conductivity_cell") {
        // Beaker with moving ions
        ctx.fillStyle = "rgba(56, 189, 248, 0.16)";
        ctx.fillRect(110, 62, 140, 68);
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 2.5;
        ctx.strokeRect(110, 56, 140, 74);
        // Electrodes
        ctx.fillStyle = "#94a3b8";
        ctx.fillRect(138, 42, 10, 76);
        ctx.fillRect(212, 42, 10, 76);
        // Glowing bulb
        const glow = 0.6 + ((Math.sin(t * 4) + 1) / 2) * 0.4;
        ctx.fillStyle = `rgba(245, 208, 97, ${glow})`;
        ctx.beginPath(); ctx.arc(180, 26, 12, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#f5d061";
        ctx.beginPath(); ctx.moveTo(143, 42); ctx.lineTo(143, 26); ctx.lineTo(168, 26); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(217, 42); ctx.lineTo(217, 26); ctx.lineTo(192, 26); ctx.stroke();
        // Moving ions
        const dx = Math.sin(t * 2) * 16;
        ctx.fillStyle = "#34d399";
        ctx.beginPath(); ctx.arc(168 + dx, 88, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#f87171";
        ctx.beginPath(); ctx.arc(192 - dx, 108, 5, 0, Math.PI * 2); ctx.fill();
      }

      animId = requestAnimationFrame(loop);
    }

    loop();
  }

  window.KBC_VISUALS = { renderVisual, stopVisual };
})();
