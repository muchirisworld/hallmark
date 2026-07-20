import { useEffect, useRef } from "react";

const testimonials = [
	{
		quote:
			"We were getting traffic but almost no inquiries. They rebuilt the site and the intake flow. Within six weeks we had a consistent stream of qualified leads coming in through the contact form.",
		author: "MARCUS CHEN",
		role: "FOUNDER, NORR SYSTEMS",
		year: "2024",
	},
	{
		quote:
			"The Company understood our positioning problem before we did. They didn't just build a website — they gave us a clear message, a structure that converts, and follow-up automation we actually use.",
		author: "ELENA ROSTOVA",
		role: "PRINCIPAL CONSULTANT, ATLAS ADVISORY",
		year: "2025",
	},
];

export default function Testimonials() {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		let animationFrameId = 0;
		let time = 0;

		const resizeCanvas = () => {
			const displayWidth = canvas.clientWidth;
			const displayHeight = canvas.clientHeight;
			if (canvas.width !== displayWidth || canvas.height !== displayHeight) {
				canvas.width = displayWidth;
				canvas.height = displayHeight;
			}
		};

		// Smoke wave configuration
		const waves = [
			{
				freqX: 0.0015,
				freqY: 0.008,
				amp: 90,
				speed: 0.015,
				color: "rgba(123, 47, 255, 0.08)",
			},
			{
				freqX: 0.002,
				freqY: 0.012,
				amp: 70,
				speed: 0.012,
				color: "rgba(168, 85, 247, 0.06)",
			},
			{
				freqX: 0.001,
				freqY: 0.006,
				amp: 110,
				speed: 0.01,
				color: "rgba(196, 168, 255, 0.07)",
			},
		];

		const render = () => {
			resizeCanvas();
			time += 0.5;

			const w = canvas.width;
			const h = canvas.height;

			// Clear the canvas to allow transparency
			ctx.clearRect(0, 0, w, h);

			// Draw generative smoke waves
			ctx.save();
			// High blur filter creates soft smoke cloud gradients
			ctx.filter = "blur(32px)";

			waves.forEach((wave) => {
				ctx.beginPath();
				ctx.strokeStyle = wave.color;
				ctx.lineWidth = 20;

				const phase = time * wave.speed;
				const centerY = h / 2;

				for (let x = 0; x <= w; x += 15) {
					const y =
						Math.sin(x * wave.freqX + phase) *
							Math.cos(x * 0.0003 + phase * 0.5) *
							wave.amp +
						centerY;
					if (x === 0) {
						ctx.moveTo(x, y);
					} else {
						ctx.lineTo(x, y);
					}
				}
				ctx.stroke();
			});

			ctx.restore();

			animationFrameId = requestAnimationFrame(render);
		};

		render();

		return () => {
			cancelAnimationFrame(animationFrameId);
		};
	}, []);

	return (
		<section className="relative w-full bg-transparent text-primary-light py-24 md:py-36 px-6 md:px-24 select-none overflow-hidden border-t border-primary-light/10">
			{/* Background Smoke Canvas */}
			<canvas
				ref={canvasRef}
				className="absolute inset-0 w-full h-full block pointer-events-none"
			/>

			{/* Grid Content */}
			<div className="relative max-w-6xl mx-auto flex flex-col gap-16 z-10">
				{/* Header */}
				<div className="flex flex-col gap-2">
					<span className="font-sans text-xs font-bold tracking-widest text-text-muted-2 uppercase">
						[ CLIENT RESULTS ]
					</span>
					<h2 className="font-heading text-3xl md:text-5xl font-extrabold uppercase tracking-tighter">
						IN THEIR
						<br />
						OWN WORDS
					</h2>
				</div>

				{/* Testimonials stack */}
				<div className="flex flex-col gap-20">
					{testimonials.map((test) => (
						<div
							key={test.author}
							className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 border-t border-primary-light/10 pt-12"
						>
							{/* Quote text: 8 cols */}
							<div className="lg:col-span-8">
								<blockquote className="font-sans text-2xl md:text-3xl font-normal leading-relaxed text-primary-light">
									“{test.quote}”
								</blockquote>
							</div>

							{/* Stakeholder Details: 4 cols */}
							<div className="lg:col-span-4 flex flex-col justify-end gap-1.5 font-sans border-l-2 border-accent-blue pl-6 py-2">
								<span className="font-heading text-sm font-bold tracking-wide text-primary-light">
									{test.author}
								</span>
								<span className="text-xs font-bold tracking-wider text-text-muted-2 uppercase">
									{test.role}
								</span>
								<span className="text-[10px] font-bold tracking-widest text-text-muted-2 uppercase">
									YEAR {"//"} {test.year}
								</span>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
