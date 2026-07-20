/* Hallmark · macrostructure: Marquee Hero · theme: Midnight · genre: editorial · craft: Awwwards Architectural Grid */
import { gsap } from "gsap";
import { useEffect, useRef } from "react";

interface HeroProps {
	isPreloaded?: boolean;
}

export default function HeroWebGL({ isPreloaded = true }: HeroProps) {
	const containerRef = useRef<HTMLDivElement>(null);

	// GSAP Entrance Reveal Choreography
	useEffect(() => {
		if (!isPreloaded) return;

		const ctx = gsap.context(() => {
			const tl = gsap.timeline({ delay: 0.15 });

			// Grid lines reveal
			tl.fromTo(
				".hero-grid-line",
				{ opacity: 0, scaleY: 0 },
				{ opacity: 1, scaleY: 1, duration: 1.0, ease: "power3.inOut" },
			);

			// Header cell content
			tl.fromTo(
				".hero-reveal-header",
				{ opacity: 0, y: -15 },
				{ opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
				"-=0.5",
			);

			// Main typography reveal from overflow-hidden line containers
			tl.fromTo(
				".hero-reveal-title-serif",
				{ yPercent: 110, rotateX: -20, opacity: 0 },
				{
					yPercent: 0,
					rotateX: 0,
					opacity: 1,
					duration: 1.1,
					ease: "power4.out",
				},
				"-=0.4",
			);

			tl.fromTo(
				".hero-reveal-title-sans",
				{ yPercent: 110, rotateX: -20, opacity: 0 },
				{
					yPercent: 0,
					rotateX: 0,
					opacity: 1,
					duration: 1.1,
					ease: "power4.out",
				},
				"-=0.9",
			);

			// Body copy cells & crosshair marks reveal
			tl.fromTo(
				".hero-reveal-cell",
				{ opacity: 0, y: 20 },
				{
					opacity: 1,
					y: 0,
					duration: 0.8,
					stagger: 0.1,
					ease: "power3.out",
				},
				"-=0.7",
			);

			tl.fromTo(
				".hero-crosshair",
				{ opacity: 0, scale: 0 },
				{
					opacity: 1,
					scale: 1,
					duration: 0.6,
					stagger: 0.1,
					ease: "back.out(2)",
				},
				"-=0.5",
			);
		}, containerRef);

		return () => ctx.revert();
	}, [isPreloaded]);

	const handleScrollTo = (targetId: string) => {
		const lenis = (
			window as unknown as { lenis?: { scrollTo: (targetId: string) => void } }
		).lenis;
		if (lenis) {
			lenis.scrollTo(targetId);
		} else {
			document.querySelector(targetId)?.scrollIntoView({ behavior: "smooth" });
		}
	};

	return (
		<section
			ref={containerRef}
			className="relative min-h-screen w-full bg-primary-dark text-primary-light overflow-hidden select-none flex flex-col justify-between"
		>
			{/* Architectural Grid Lines Overlay */}
			<div className="absolute inset-0 pointer-events-none grid grid-cols-1 md:grid-cols-5 z-0">
				<div className="hero-grid-line border-r border-white/10 h-full origin-top" />
				<div className="hero-grid-line border-r border-white/10 h-full origin-top hidden md:block" />
				<div className="hero-grid-line border-r border-white/10 h-full origin-top hidden md:block" />
				<div className="hero-grid-line border-r border-white/10 h-full origin-top hidden md:block" />
				<div className="hidden md:block h-full" />
			</div>

			{/* ROW 1: Header Bar Grid */}
			<div className="relative z-10 grid grid-cols-2 md:grid-cols-5 border-b border-white/10 text-xs font-sans uppercase tracking-widest min-h-[60px] md:min-h-[70px]">
				{/* Cell 2: Empty spacer */}
				{/*<div className="hidden md:block border-r border-white/10" />*/}

				{/* Cell 4: Spacer */}
				{/*<div className="hidden md:block border-r border-white/10" />*/}
			</div>

			{/* ROW 2: Main Editorial Headline Row */}
			<div className="relative z-10 border-b border-white/10 py-6 md:py-10 px-6 md:px-8 flex items-center justify-center overflow-hidden">
				<h1 className="flex flex-wrap items-baseline justify-center gap-x-2 md:gap-x-4 leading-none tracking-tighter">
					{/* Left Part: Elegant High-Contrast Italic Serif */}
					<span className="block overflow-hidden">
						<span className="hero-reveal-title-serif inline-block font-serif italic text-5xl sm:text-7xl md:text-8xl lg:text-[9.5rem] font-normal text-primary-light pr-2">
							The
						</span>
					</span>

					{/* Right Part: Heavy Grotesk Sans-Serif */}
					<span className="block overflow-hidden">
						<span className="hero-reveal-title-sans inline-block font-heading font-extrabold uppercase text-5xl sm:text-7xl md:text-8xl lg:text-[9.5rem] text-primary-light">
							Company
						</span>
					</span>
				</h1>
			</div>

			{/* ROW 3: Three-Column Content Row */}
			<div className="relative z-10 grid grid-cols-1 md:grid-cols-5 flex-1 items-stretch">
				{/* Left Column (Cell 1 & 2): Studio Mission Statement */}
				<div className="relative md:col-span-2 p-6 md:p-10 border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between">
					{/* Top Left Crosshair */}
					<div className="hero-crosshair absolute top-4 left-4 text-accent-blue/50 font-mono text-sm leading-none">
						+
					</div>

					<div className="hero-reveal-cell my-auto max-w-sm">
						<p className="font-sans text-sm md:text-base text-primary-light/85 leading-relaxed">
							Digital agency with{" "}
							<em className="font-serif italic font-normal text-accent-blue">
								strengths
							</em>{" "}
							in web architecture and interaction design. Currently{" "}
							<em className="font-serif italic font-normal text-accent-blue">
								building
							</em>{" "}
							high-performance web pipelines and bespoke software systems.
						</p>
					</div>

				</div>

				{/* Center Column (Cell 3): Elegant Empty Column with Center Crosshair */}
				<div className="relative md:col-span-1 border-b md:border-b-0 md:border-r border-white/10 flex items-center justify-center p-6 md:p-4 overflow-hidden bg-gradient-to-b from-transparent via-white/[0.01] to-transparent">
					<div className="hero-crosshair text-accent-blue/40 font-sans text-xl font-light">
						✴
					</div>
				</div>

				{/* Right Column (Cell 4 & 5): Location & Context */}
				<div className="relative md:col-span-2 p-6 md:p-10 flex flex-col justify-between">
					{/* Top Right Specs */}
					<div className="hero-reveal-cell flex justify-between items-start w-full font-sans text-xs tracking-widest uppercase text-primary-light/60">
						<span>Digital Architecture</span>
						<span>• Motion Design</span>
					</div>

					{/* Center right circle status indicator */}
					<div className="hero-reveal-cell flex justify-end my-4">
						<div className="size-4 rounded-full bg-accent-blue shadow-[0_0_12px_rgba(59,130,246,0.6)]" />
					</div>

					{/* Bottom Right Location & Bio Paragraph */}
					<div className="hero-reveal-cell my-auto max-w-sm ml-auto text-right">
						<p className="font-sans text-sm md:text-base text-primary-light/85 leading-relaxed">
							Based in{" "}
							<em className="font-serif italic font-normal text-accent-blue">
								NYC {"//"} GMT-4
							</em>
							, moving code & design since 2024. Currently architecting modern
							web apps while sipping{" "}
							<em className="font-serif italic font-normal text-accent-blue">
								espresso
							</em>
							.
						</p>
					</div>

					{/* Bottom Right Crosshair */}
					<div className="hero-crosshair absolute bottom-4 right-4 text-accent-blue/50 font-mono text-sm leading-none">
						+
					</div>
				</div>
			</div>
		</section>
	);
}
