
"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        let animationFrame;
        let particles = [];
        let mouse = {
            x: -1000,
            y: -1000,
            active: false,
        };

        const PARTICLE_COUNT = 40;
        const CONNECTION_DISTANCE = 100;
        const MOUSE_RADIUS = 150;

        // =====================================
        // DIMENSIONS DU CANVAS
        // =====================================

        const resizeCanvas = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;

            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        // =====================================
        // CRÉATION DES PARTICULES
        // =====================================

        const createParticles = () => {
            particles = Array.from(
                { length: PARTICLE_COUNT },
                () => ({
                    x: Math.random() * window.innerWidth,
                    y: Math.random() * window.innerHeight,
                    vx: (Math.random() - 0.5) * 0.8,
                    vy: (Math.random() - 0.5) * 0.8,
                    radius: Math.random() * 1.8 + 0.8,
                    opacity: Math.random() * 0.5 + 0.3,
                })
            );
        };

        // =====================================
        // POSITION DE LA SOURIS
        // =====================================

        const handleMouseMove = (event) => {
            mouse.x = event.clientX;
            mouse.y = event.clientY;
            mouse.active = true;
        };

        const handleMouseLeave = () => {
            mouse.active = false;
        };

        // =====================================
        // ANIMATION DES PARTICULES
        // =====================================

        const animate = () => {
            ctx.clearRect(
                0,
                0,
                window.innerWidth,
                window.innerHeight
            );

            particles.forEach((particle) => {
                // Mouvement naturel
                particle.x += particle.vx;
                particle.y += particle.vy;

                // Attraction vers la souris
                if (mouse.active) {
                    const dx = mouse.x - particle.x;
                    const dy = mouse.y - particle.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < MOUSE_RADIUS && distance > 0) {
                        const force = (1 - distance / MOUSE_RADIUS) * 0.025;

                        particle.vx += dx * force;
                        particle.vy += dy * force;
                    }
                }

                // Limitation de la vitesse
                particle.vx *= 0.985;
                particle.vy *= 0.985;

                // Rebond sur les limites
                if (particle.x < 0 || particle.x > window.innerWidth) {
                    particle.vx *= -1;
                }

                if (particle.y < 0 || particle.y > window.innerHeight) {
                    particle.vy *= -1;
                }

                // Dessin des particules
                ctx.beginPath();
                ctx.arc(
                    particle.x,
                    particle.y,
                    particle.radius,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle = `rgba(56, 189, 248, ${particle.opacity})`;
                ctx.shadowBlur = 10;
                ctx.shadowColor = "#fff";
                ctx.fill();
                ctx.shadowBlur = 0;
            });

            // =====================================
            // LIAISONS ENTRE LES PARTICULES
            // =====================================

            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < CONNECTION_DISTANCE) {
                        const opacity =
                            (1 - distance / CONNECTION_DISTANCE) * 0.45;

                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);

                        ctx.strokeStyle = `rgba(56, 189, 248, ${opacity})`;
                        ctx.lineWidth = 0.7;
                        ctx.stroke();
                    }
                }
            }

            // =====================================
            // CONNEXION AVEC LA SOURIS
            // =====================================

            if (mouse.active) {
                particles.forEach((particle) => {
                    const dx = mouse.x - particle.x;
                    const dy = mouse.y - particle.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < MOUSE_RADIUS) {
                        const opacity =
                            (1 - distance / MOUSE_RADIUS) * 0.65;

                        ctx.beginPath();
                        ctx.moveTo(mouse.x, mouse.y);
                        ctx.lineTo(particle.x, particle.y);

                        ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                });

                // Point central lumineux
                ctx.beginPath();
                ctx.arc(mouse.x, mouse.y, 2, 0, Math.PI * 2);
                ctx.fillStyle = "#ffffff";
                ctx.shadowBlur = 15;
                ctx.shadowColor = "#38bdf8";
                ctx.fill();
                ctx.shadowBlur = 0;
            }

            animationFrame = requestAnimationFrame(animate);
        };

        // =====================================
        // INITIALISATION
        // =====================================

        resizeCanvas();
        createParticles();
        animate();

        window.addEventListener("resize", resizeCanvas);
        window.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseleave", handleMouseLeave);
        document.addEventListener("mouseenter", () => {
            mouse.active = true;
        });

        return () => {
            cancelAnimationFrame(animationFrame);

            window.removeEventListener("resize", resizeCanvas);
            window.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="pointer-events-none fixed inset-0 z-[9999] hidden md:block"
            aria-hidden="true"
        />
    );
}
