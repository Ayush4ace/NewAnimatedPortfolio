"use client";

import { useEffect, useRef } from "react";

export default function ParticleBackground() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const particlesCount = 50;
        const colors = ["rgba(255, 255, 255, 0.7)"];
        let particles: Particle[] = [];

        class Particle {
            x: number;
            y: number;
            radius: number;
            color: string;
            speedX: number;
            speedY: number;
            canvas: HTMLCanvasElement;
            ctx: CanvasRenderingContext2D;

            constructor(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, colors: string[]) {
                this.canvas = canvas;
                this.ctx = ctx;

                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.radius = Math.random() * 2 + 1;
                this.color = colors[Math.floor(Math.random() * colors.length)];
                this.speedX = (Math.random() - 0.5) * 0.5;
                this.speedY = (Math.random() - 0.5) * 0.5;
            }

            draw() {
                this.ctx.beginPath();
                this.ctx.arc(this.x, this.y, this.radius, 0, 2 * Math.PI);
                this.ctx.shadowBlur = 10;
                this.ctx.shadowColor = this.color;
                this.ctx.fillStyle = this.color;
                this.ctx.fill();
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Wrap around edges
                if (this.x < 0) this.x = this.canvas.width;
                if (this.x > this.canvas.width) this.x = 0;
                if (this.y < 0) this.y = this.canvas.height;
                if (this.y > this.canvas.height) this.y = 0;

                this.draw();
            }
        }

        //  Create Particles
        function createParticles() {
            particles = [];
            for (let i = 0; i < particlesCount; i++) {
                if(!canvas || !ctx) return
                particles.push(new Particle(canvas, ctx, colors));
            }
        }

        //  Handle Resize
        function handleResize() {
            if(!canvas) return;
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            createParticles();
        }

        handleResize();
        window.addEventListener("resize", handleResize);

        let animationId: number;

        //  Animate
        function animate() {
            if(!canvas || !ctx) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach((p) => p.update());
            animationId = requestAnimationFrame(animate);
        }

        animate();

        //  Cleanup
        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none z-0" />;
}
