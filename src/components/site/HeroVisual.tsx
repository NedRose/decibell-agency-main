import { useEffect, useRef, useState } from "react";

/**
 * Hero visual — Advanced 3D Cyber-Sphere rendered in Canvas.
 * Directly inspired by the requested visual: a glowing wireframe geodesic dome
 * with a bright energy core, magenta/cyan nodes, and starburst rays.
 * 100% transparent background, perfectly round, truly 3D and animated.
 */
export function HeroVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  // Mouse parallax for the container
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setOffset({ x, y });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // 3D Engine & Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // Handle high-DPI displays for perfectly sharp rendering
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;
    const cx = width / 2;
    const cy = height / 2;
    const radius = width * 0.38;

    // 1. Generate Fibonacci Sphere points (Geodesic nodes)
    const numPoints = 150;
    const points: { x: number; y: number; z: number; isMagenta: boolean }[] = [];
    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle

    for (let i = 0; i < numPoints; i++) {
      const y = 1 - (i / (numPoints - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = phi * i;

      points.push({
        x: Math.cos(theta) * r,
        y: y,
        z: Math.sin(theta) * r,
        // ~30% of nodes are magenta, rest are cyan/blue
        isMagenta: Math.random() > 0.7,
      });
    }

    // 2. Compute edges (connect nearest neighbors to form triangles)
    const edges: [number, number][] = [];
    for (let i = 0; i < numPoints; i++) {
      const p1 = points[i];
      const distances = points
        .map((p2, j) => ({
          j,
          d: Math.hypot(p1.x - p2.x, p1.y - p2.y, p1.z - p2.z),
        }))
        .filter((item) => item.j !== i);

      distances.sort((a, b) => a.d - b.d);
      // Connect to 3-4 closest to form a nice web
      for (let k = 0; k < 3; k++) {
        if (i < distances[k].j) {
          edges.push([i, distances[k].j]);
        }
      }
    }

    // 3. Orbiting particles/dust (outer ring)
    const numDust = 80;
    const dust: { x: number; y: number; z: number; speed: number; angle: number }[] = [];
    for (let i = 0; i < numDust; i++) {
      dust.push({
        x: (Math.random() - 0.5) * 2,
        y: (Math.random() - 0.5) * 2,
        z: (Math.random() - 0.5) * 2,
        speed: 0.001 + Math.random() * 0.002,
        angle: Math.random() * Math.PI * 2,
      });
    }

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      time += 0.003;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "screen";

      // --- LAYER 1: Ambient Glow & Starburst Core ---
      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 1.5);
      coreGrad.addColorStop(0, "rgba(255, 255, 255, 1)");
      coreGrad.addColorStop(0.1, "rgba(167, 139, 250, 0.8)"); // Purple/Magenta core
      coreGrad.addColorStop(0.4, "rgba(56, 189, 248, 0.2)");  // Cyan mid
      coreGrad.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.5, 0, Math.PI * 2);
      ctx.fill();

      // Starburst rays (like the reference image)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * 0.2);
      for (let i = 0; i < 40; i++) {
        const angle = (i / 40) * Math.PI * 2;
        const length = radius * (0.8 + Math.random() * 0.4);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(angle) * length, Math.sin(angle) * length);
        
        const rayGrad = ctx.createLinearGradient(0, 0, Math.cos(angle) * length, Math.sin(angle) * length);
        rayGrad.addColorStop(0, "rgba(167, 139, 250, 0.4)");
        rayGrad.addColorStop(1, "rgba(56, 189, 248, 0)");
        
        ctx.strokeStyle = rayGrad;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();


      // --- LAYER 2: 3D Wireframe Sphere ---
      const rotY = time;
      const rotX = time * 0.6;
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

      // Project 3D points to 2D
      const projected = points.map((p) => {
        // Rotate Y
        let x1 = p.x * cosY - p.z * sinY;
        let z1 = p.x * sinY + p.z * cosY;
        // Rotate X
        let y2 = p.y * cosX - z1 * sinX;
        let z2 = p.y * sinX + z1 * cosX;

        // Simple perspective projection
        const perspective = 300;
        const scale = perspective / (perspective + z2 * radius * 0.4);

        return {
          x: cx + x1 * radius * scale,
          y: cy + y2 * radius * scale,
          z: z2,
          scale: scale,
          isMagenta: p.isMagenta,
        };
      });

      // Draw Edges (Wireframe)
      ctx.lineWidth = 0.8;
      edges.forEach(([i, j]) => {
        const p1 = projected[i];
        const p2 = projected[j];
        
        // Depth fading: lines in back are dimmer
        const zAvg = (p1.z + p2.z) / 2;
        const alpha = Math.max(0.05, 0.4 + zAvg * 0.5);
        
        ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`; // Indigo/blue lines
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });

      // Draw Nodes (Glowing Dots)
      projected.forEach((p) => {
        const alpha = Math.max(0.1, 0.8 + p.z * 0.5);
        const color = p.isMagenta 
          ? `rgba(232, 121, 249, ${alpha})` // Fuchsia/Magenta
          : `rgba(56, 189, 248, ${alpha})`; // Cyan

        ctx.fillStyle = color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = color;

        ctx.beginPath();
        // Dots closer to camera are slightly larger
        ctx.arc(p.x, p.y, (p.isMagenta ? 2.5 : 1.5) * p.scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      });

      // --- LAYER 3: Orbiting Dust/Rings ---
      ctx.fillStyle = "rgba(167, 139, 250, 0.6)";
      dust.forEach((d) => {
        d.angle += d.speed;
        // Outer orbit radius
        const orbitR = radius * 1.25;
        const dx = Math.cos(d.angle) * orbitR * d.x;
        const dy = Math.sin(d.angle) * orbitR * d.y;
        
        ctx.beginPath();
        ctx.arc(cx + dx, cy + dy, 1, 0, Math.PI * 2);
        ctx.fill();
      });

      // Render loop
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="pointer-events-none relative mx-auto aspect-square w-full max-w-[540px] flex items-center justify-center">
      {/* Background ambient glow to ground the visual */}
      <div className="absolute inset-[20%] rounded-full bg-violet-600/20 blur-[100px]" />
      
      {/* The Container holding the 3D Canvas */}
      <div 
        className="relative w-full h-full animate-float drop-shadow-[0_0_20px_rgba(79,70,229,0.4)]"
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
          transition: "transform 0.4s cubic-bezier(0.2,0.8,0.2,1)",
        }}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          style={{ mixBlendMode: "screen" }}
          aria-label="3D Glowing Geodesic Energy Sphere"
        />
      </div>
      
      {/* Outer framing rings to match the reference image exactly */}
      <div className="absolute inset-[8%] animate-spin-slow rounded-full border-[0.5px] border-indigo-400/20 [animation-duration:20s]" />
      <div className="absolute inset-[15%] animate-spin-slow rounded-full border border-dashed border-violet-400/20 [animation-direction:reverse] [animation-duration:15s]" />
    </div>
  );
}
