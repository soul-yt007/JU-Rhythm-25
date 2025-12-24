"use client";

import { useEffect, useRef } from "react";

const VortexAnimation = () => {
  const canvasRef = useRef(null);
  const stars = useRef([]);
  const centerX = useRef(0);
  const centerY = useRef(0);

  const generatePurpleShade = () => {
    const hue = Math.floor(Math.random() * 60) + 240;
    const saturation = Math.floor(Math.random() * 40) + 60;
    const lightness = Math.floor(Math.random() * 30) + 40;
    return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  };

  const initStars = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    stars.current = [];
    const numStars = 200;

    for (let i = 0; i < numStars; i++) {
      const orbitRadius = Math.random() * (canvas.width / 2) + 50;
      const angle = Math.random() * Math.PI * 2;
      const x = centerX.current + Math.cos(angle) * orbitRadius;
      const y = centerY.current + Math.sin(angle) * orbitRadius;
      const radius = Math.random() * 2 + 1;
      const speed = Math.random() * 0.5 + 0.1;
      const color = generatePurpleShade();
      const glowColor = color.replace("hsl", "hsla").replace(")", ", 0.5)");
      const glowRadius = radius * (Math.random() * 5 + 3);
      const orbitSpeed = (Math.random() - 0.5) * 0.002;

      stars.current.push({
        x,
        y,
        radius,
        color,
        glowColor,
        speed,
        glowRadius,
        angle,
        orbitRadius,
        orbitSpeed,
      });
    }
  };

  const animate = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.current.forEach((star) => {
      star.angle += star.orbitSpeed;
      star.x = centerX.current + Math.cos(star.angle) * star.orbitRadius;
      star.y = centerY.current + Math.sin(star.angle) * star.orbitRadius;

      const gradient = ctx.createRadialGradient(
        star.x, star.y, 0,
        star.x, star.y, star.glowRadius
      );
      gradient.addColorStop(0, star.glowColor);
      gradient.addColorStop(0.1, star.glowColor);
      gradient.addColorStop(0.6, "rgba(0, 0, 0, 0)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.beginPath();
      ctx.arc(star.x, star.y, star.glowRadius, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = star.color;
      ctx.fill();
    });

    requestAnimationFrame(animate);
  };

  const handleResize = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    centerX.current = canvas.width / 2;
    centerY.current = canvas.height / 2;
    initStars();
  };

  useEffect(() => {
    handleResize();
    animate();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full"
      style={{ WebkitBackfaceVisibility: "hidden" }}
    />
  );
};

export default VortexAnimation;



