import { useEffect, useRef } from 'react';

// Real-time 3D icosahedron vertices & faces for the StarchainLab Web3 & Trading core
const PHI = (1 + Math.sqrt(5)) / 2;
const RAW_VERTS = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
].map(([x, y, z]) => {
  const len = Math.hypot(x, y, z);
  return [x / len, y / len, z / len];
});

const FACES = [
  [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
  [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
  [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
  [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
];

const ORBIT_NODES = [
  { r: 1.55, speed: 0.55, phase: 0.0, tilt: 0.42, size: 11, color: '#00a2ff' },
  { r: 1.72, speed: -0.42, phase: 1.4, tilt: -0.35, size: 9, color: '#00e0a4' },
  { r: 1.48, speed: 0.68, phase: 2.6, tilt: 0.65, size: 8, color: '#38bdf8' },
  { r: 1.85, speed: -0.36, phase: 3.9, tilt: 0.22, size: 10, color: '#00dca8' },
  { r: 1.62, speed: 0.48, phase: 5.1, tilt: -0.58, size: 9, color: '#0077ff' },
];

function rotatePoint([x, y, z], rx, ry) {
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = x * cosY + z * sinY;
  const z1 = -x * sinY + z * cosY;

  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;
  return [x1, y2, z2];
}

export function Hero3DScene({ mouseRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let w = 0;
    let h = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let smoothMx = 0;
    let smoothMy = 0;
    const start = performance.now();

    const draw = (now) => {
      rafId = requestAnimationFrame(draw);
      const t = (now - start) / 1000;
      const mx = mouseRef?.current?.x ?? 0;
      const my = mouseRef?.current?.y ?? 0;
      smoothMx += (mx - smoothMx) * 0.08;
      smoothMy += (my - smoothMy) * 0.08;

      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const baseR = Math.min(w, h) * 0.24;
      const rx = 0.35 + smoothMy * 0.45 + Math.sin(t * 0.5) * 0.08;
      const ry = t * 0.45 + smoothMx * 0.65;

      // Soft volumetric cyan-mint aura behind 3D core
      const aura = ctx.createRadialGradient(cx, cy, baseR * 0.15, cx, cy, baseR * 1.9);
      aura.addColorStop(0, 'rgba(0, 162, 255, 0.24)');
      aura.addColorStop(0.5, 'rgba(0, 224, 164, 0.10)');
      aura.addColorStop(1, 'rgba(0, 224, 164, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 1.9, 0, Math.PI * 2);
      ctx.fill();

      // Project 3D icosahedron vertices
      const fov = baseR * 4.5;
      const projected = RAW_VERTS.map((v) => {
        const [px, py, pz] = rotatePoint(v, rx, ry);
        const scale = fov / (fov - pz * baseR);
        return {
          x: cx + px * baseR * scale,
          y: cy + py * baseR * scale,
          z: pz,
          nx: px,
          ny: py,
          nz: pz,
        };
      });

      // Sort faces back-to-front (painter's algorithm)
      const sortedFaces = FACES.map((face) => {
        const a = projected[face[0]];
        const b = projected[face[1]];
        const c = projected[face[2]];
        const avgZ = (a.z + b.z + c.z) / 3;
        return { face, a, b, c, avgZ };
      }).sort((f1, f2) => f1.avgZ - f2.avgZ);

      sortedFaces.forEach(({ a, b, c, avgZ }) => {
        // Specular lighting from top-left
        const nx = (a.nx + b.nx + c.nx) / 3;
        const ny = (a.ny + b.ny + c.ny) / 3;
        const nz = (a.nz + b.nz + c.nz) / 3;
        const light = Math.max(0.15, -nx * 0.45 - ny * 0.55 + nz * 0.7);

        const alpha = avgZ > 0 ? 0.34 + light * 0.36 : 0.12 + light * 0.14;
        const grad = ctx.createLinearGradient(a.x, a.y, c.x, c.y);
        grad.addColorStop(0, `rgba(0, 153, 255, ${alpha.toFixed(3)})`);
        grad.addColorStop(1, `rgba(0, 224, 164, ${(alpha * 0.85).toFixed(3)})`);

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineTo(c.x, c.y);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.strokeStyle =
          avgZ > 0
            ? `rgba(255, 255, 255, ${(0.28 + light * 0.45).toFixed(2)})`
            : 'rgba(0, 162, 255, 0.22)';
        ctx.lineWidth = avgZ > 0 ? 1.35 : 0.8;
        ctx.stroke();
      });

      // Orbiting 3D blockchain nodes + light threads
      const nodePositions = ORBIT_NODES.map((n) => {
        const ang = t * n.speed + n.phase + smoothMx * 0.5;
        const ox = Math.cos(ang) * n.r;
        const oz = Math.sin(ang) * n.r;
        const oy = Math.sin(ang + n.tilt) * 0.48 + smoothMy * 0.22;
        const scale = fov / (fov - oz * baseR);
        return {
          x: cx + ox * baseR * scale,
          y: cy + oy * baseR * scale,
          z: oz,
          size: n.size * scale,
          color: n.color,
        };
      });

      // Draw network threads from core to nodes
      nodePositions.forEach((np) => {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(np.x, np.y);
        ctx.strokeStyle = np.z > 0 ? 'rgba(0, 224, 164, 0.36)' : 'rgba(0, 153, 255, 0.16)';
        ctx.lineWidth = np.z > 0 ? 1.2 : 0.8;
        ctx.stroke();
      });

      // Draw glowing 3D node spheres/gems
      nodePositions
        .slice()
        .sort((n1, n2) => n1.z - n2.z)
        .forEach((np) => {
          const g = ctx.createRadialGradient(
            np.x - np.size * 0.3,
            np.y - np.size * 0.3,
            1,
            np.x,
            np.y,
            np.size
          );
          g.addColorStop(0, '#ffffff');
          g.addColorStop(0.45, np.color);
          g.addColorStop(1, '#04131c');

          ctx.beginPath();
          ctx.arc(np.x, np.y, np.size, 0, Math.PI * 2);
          ctx.fillStyle = g;
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.65)';
          ctx.lineWidth = 1;
          ctx.stroke();
        });
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [mouseRef]);

  return (
    <div className="hero-3d-wrap">
      <canvas ref={canvasRef} className="hero-3d-canvas" aria-hidden="true" />
      <div className="hero-3d-hud hud-left" aria-hidden="true">
        <span className="hud-dot" />
        <div>
          <small>ALGO &amp; TRADING</small>
          <b>+99.98% Uptime</b>
        </div>
      </div>
      <div className="hero-3d-hud hud-right" aria-hidden="true">
        <span className="hud-dot mint" />
        <div>
          <small>SMART CONTRACTS</small>
          <b>Audited · Web3</b>
        </div>
      </div>
    </div>
  );
}
