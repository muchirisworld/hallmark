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
	const firstTextRef = useRef<HTMLParagraphElement>(null);
	const secondTextRef = useRef<HTMLParagraphElement>(null);

	const manifestoText =
		"Most websites are expensive brochures. They look polished and do nothing. We build the other kind — systems that capture attention, qualify leads, and move people to act. For consultants, agencies, and service businesses who should be winning more online.";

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

	// 3. Scroll-responsive Marquee logic
	useEffect(() => {
		const firstText = firstTextRef.current;
		const secondText = secondTextRef.current;
		if (!firstText || !secondText) return;

		let xPercent = 0;
		let direction = -1;
		let reqId = 0;

		const animate = () => {
			if (xPercent < -100) {
				xPercent = 0;
			} else if (xPercent > 0) {
				xPercent = -100;
			}
			gsap.set(firstText, { xPercent });
			gsap.set(secondText, { xPercent });
			xPercent += 0.15 * direction;
			reqId = requestAnimationFrame(animate);
		};

		const st = ScrollTrigger.create({
			trigger: document.documentElement,
			start: 0,
			end: "max",
			onUpdate: (self) => {
				direction = self.direction * -1;
			},
		});

		reqId = requestAnimationFrame(animate);

		return () => {
			cancelAnimationFrame(reqId);
			st.kill();
		};
	}, []);

	// Split text into words
	const words = manifestoText.split(" ");

	const marqueeItems = (
		<>
			<span>THE COMPANY</span>
			<span className="size-2.5 bg-accent-blue rotate-45 shrink-0" />
			<span>DESIGN & ENGINEERING</span>
			<span className="size-2.5 bg-accent-blue rotate-45 shrink-0" />
			<span>PIPELINE OVER DECORATION</span>
			<span className="size-2.5 bg-accent-blue rotate-45 shrink-0" />
			<span>BUILT TO CONVERT</span>
			<span className="size-2.5 bg-accent-blue rotate-45 shrink-0" />
		</>
	);

	return (
		<div
			ref={containerRef}
			className="w-full bg-primary-light text-primary-dark transition-colors duration-700 py-32 md:py-48 px-6 md:px-24 flex flex-col items-center justify-center gap-24 md:gap-36 overflow-hidden"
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
				<div className="relative flex whitespace-nowrap">
					<p
						ref={firstTextRef}
						className="flex items-center gap-16 font-heading text-sm md:text-base font-bold tracking-[0.25em] text-accent-blue uppercase pr-16 m-0"
					>
						{marqueeItems}
						{marqueeItems}
					</p>
					<p
						ref={secondTextRef}
						className="absolute left-full top-0 flex items-center gap-16 font-heading text-sm md:text-base font-bold tracking-[0.25em] text-accent-blue uppercase pr-16 m-0"
					>
						{marqueeItems}
						{marqueeItems}
					</p>
				</div>
			</div>
		</div>
	);
}
