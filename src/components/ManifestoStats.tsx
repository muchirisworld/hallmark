import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

// Register ScrollTrigger plugin on client-side
if (typeof window !== "undefined") {
	gsap.registerPlugin(ScrollTrigger);
}

interface ManifestoStatsProps {
	onThemeFlip: (isDark: boolean) => void;
}

export default function ManifestoStats({ onThemeFlip }: ManifestoStatsProps) {
	const containerRef = useRef<HTMLDivElement>(null);
	const paragraphRef = useRef<HTMLParagraphElement>(null);

	const manifestoText =
		"We believe in software that has a reason to exist. In design that isn't just decoration, but structure. A small team, working in one room, building with intention. We don't scale for the sake of scaling. We ship work that earns its place.";

	useEffect(() => {
		const container = containerRef.current;
		const paragraph = paragraphRef.current;
		if (!container || !paragraph) return;

		const ctx = gsap.context(() => {
			// 1. Theme flip trigger (Scroll Intersection)
			// When this section enters 50% from the bottom, notify parent to change viewport colors
			ScrollTrigger.create({
				trigger: container,
				start: "top 40%",
				end: "bottom 60%",
				onEnter: () => onThemeFlip(false), // switch to light theme
				onLeave: () => onThemeFlip(true), // switch to dark theme when leaving bottom
				onEnterBack: () => onThemeFlip(false), // switch to light theme when scrolling back up
				onLeaveBack: () => onThemeFlip(true), // switch to dark theme when leaving top
			});

			// 2. Scroll-Bound Word Reveal
			const wordSpans = paragraph.querySelectorAll(".word-span");
			gsap.fromTo(
				wordSpans,
				{ filter: "blur(12px)", opacity: 0.2, y: 15 },
				{
					filter: "blur(0px)",
					opacity: 1.0,
					y: 0,
					stagger: 0.05,
					scrollTrigger: {
						trigger: paragraph,
						start: "top 80%",
						end: "bottom 50%",
						scrub: true,
					},
				},
			);
		});

		return () => ctx.revert();
	}, [onThemeFlip]);

	// Split text into words
	const words = manifestoText.split(" ");

	return (
		<div
			ref={containerRef}
			className="w-full bg-primary-light text-primary-dark transition-colors duration-700 py-32 md:py-48 px-6 md:px-24 flex flex-col items-center justify-center gap-24 md:gap-36"
		>
			{/* Scroll-Bound Manifesto Text */}
			<div className="max-w-4xl text-center">
				<p
					ref={paragraphRef}
					className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-[1.15] text-primary-dark"
				>
					{words.map((word, idx) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: static word list
						<span key={idx} className="inline-block mr-[0.25em] word-span">
							{word}
						</span>
					))}
				</p>
			</div>

			{/* Infinite Marquee Separator */}
			<div className="w-screen overflow-hidden bg-primary-dark py-5 select-none relative -mx-6 md:-mx-24 border-y border-accent-blue/30">
				<div className="flex w-[200%] shrink-0 gap-16 whitespace-nowrap animate-cursor-marquee font-heading text-sm md:text-base font-bold tracking-[0.25em] text-accent-blue uppercase">
					{Array.from({ length: 4 }).map((_, i) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: static loop count
						<div key={i} className="flex items-center gap-16 shrink-0">
							<span>MERIDIAN STUDIO</span>
							<span className="size-2.5 bg-accent-blue rotate-45 shrink-0" />
							<span>CRAFTING THE PERMANENT</span>
							<span className="size-2.5 bg-accent-blue rotate-45 shrink-0" />
							<span>SMALL TEAM ON PURPOSE</span>
							<span className="size-2.5 bg-accent-blue rotate-45 shrink-0" />
							<span>BUILT TO OUTLAST THE SLOP</span>
							<span className="size-2.5 bg-accent-blue rotate-45 shrink-0" />
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
