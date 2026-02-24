import React, { useEffect, useRef } from 'react';

const FlowFieldBackground = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        let width, height;
        let particles = [];
        const particleCount = 1500;
        const fieldSize = 20; // Size of each grid cell
        let columns, rows;
        let field = [];

        // Noise function (Simplified version for flow field)
        const noise = (x, y) => {
            return Math.sin(x * 0.005) * Math.cos(y * 0.005) * Math.PI * 2;
        };

        const initParticles = () => {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    prevX: 0,
                    prevY: 0,
                    speed: Math.random() * 2 + 0.5,
                    color: Math.random() > 0.5 ? '#86b973' : '#2c2c2c',
                    opacity: Math.random() * 0.1 + 0.02
                });
                particles[i].prevX = particles[i].x;
                particles[i].prevY = particles[i].y;
            }
        };

        const initField = () => {
            columns = Math.floor(width / fieldSize) + 1;
            rows = Math.floor(height / fieldSize) + 1;
            field = new Array(columns * rows);
            for (let x = 0; x < columns; x++) {
                for (let y = 0; y < rows; y++) {
                    const angle = noise(x * fieldSize, y * fieldSize);
                    field[x + y * columns] = {
                        x: Math.cos(angle),
                        y: Math.sin(angle)
                    };
                }
            }
        };

        const resize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            initField();
            initParticles();
            // Clear once on resize
            ctx.fillStyle = '#f5f0e6';
            ctx.fillRect(0, 0, width, height);
        };

        const draw = () => {
            // Even subtler fade for trails
            ctx.fillStyle = 'rgba(245, 240, 230, 0.02)';
            ctx.fillRect(0, 0, width, height);

            particles.forEach((p) => {
                const x = Math.floor(p.x / fieldSize);
                const y = Math.floor(p.y / fieldSize);
                const index = x + y * columns;

                if (field[index]) {
                    const force = field[index];
                    p.x += force.x * p.speed;
                    p.y += force.y * p.speed;
                }

                ctx.beginPath();
                ctx.moveTo(p.prevX, p.prevY);
                ctx.lineTo(p.x, p.y);
                ctx.strokeStyle = p.color;
                ctx.globalAlpha = p.opacity * 0.4; // Significantly decreased opacity
                ctx.lineWidth = 0.5;
                ctx.stroke();

                p.prevX = p.x;
                p.prevY = p.y;

                // Reset particle if it goes off screen
                if (p.x < 0 || p.x > width || p.y < 0 || p.y > height) {
                    p.x = Math.random() * width;
                    p.y = Math.random() * height;
                    p.prevX = p.x;
                    p.prevY = p.y;
                }
            });

            // Slowly evolve the field
            for (let i = 0; i < field.length; i++) {
                // Subtle rotation of field vectors over time
                const angle = Math.atan2(field[i].y, field[i].x) + 0.001;
                field[i].x = Math.cos(angle);
                field[i].y = Math.sin(angle);
            }

            animationFrameId = requestAnimationFrame(draw);
        };

        window.addEventListener('resize', resize);
        resize();
        draw();

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-0"
        />
    );
};

export default FlowFieldBackground;
