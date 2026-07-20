import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

if (typeof window !== "undefined") {
	gsap.registerPlugin(ScrollTrigger);
}

export default function BentoGrid() {
	const containerRef = useRef<HTMLDivElement>(null);
	const rightColRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const container = containerRef.current;
		const rightCol = rightColRef.current;
		if (!container || !rightCol) return;

		const ctx = gsap.context(() => {
			// Parallax effect on right column - scroll double speed
			gsap.fromTo(
				rightCol,
				{ y: 150 },
				{
					y: -250,
					ease: "none",
					scrollTrigger: {
						trigger: container,
						start: "top bottom",
						end: "bottom top",
						scrub: true,
					},
				},
			);
		});

		return () => ctx.revert();
	}, []);

	const insights = [
		{
			title: "You work with us directly",
			text: "No account managers, no handoffs to juniors. Every engagement runs through the people who own the work — which means faster decisions, cleaner outcomes, and no context lost in translation.",
		},
		{
			title: "Three clients at a time",
			text: "We limit active engagements to three. Your project gets our full attention — not a slice of an overstretched team. Focused work produces better systems than distributed effort.",
		},
		{
			title: "Function before form",
			text: "Every decision is measured against one question: does this help the client acquire or convert? We build things that perform, not things that impress in screenshots.",
		},
	];

	return (
		<section
			ref={containerRef}
			className="w-full bg-primary-light text-primary-dark py-24 md:py-48 px-6 md:px-24 select-none overflow-visible"
		>
			<div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 relative">
				{/* Left Column: Sticky Typographic Insights */}
				<div className="md:sticky md:top-28 self-start flex flex-col gap-12 py-4">
					<div className="flex flex-col gap-2">
						<span className="font-sans text-xs font-bold tracking-widest text-text-muted-1 uppercase">
							[ HOW WE WORK ]
						</span>
						<h2 className="font-heading text-4xl md:text-6xl font-extrabold uppercase tracking-tighter">
							OUR
							<br />
							APPROACH
						</h2>
					</div>

					<div className="flex flex-col gap-12 mt-4 max-w-md">
						{insights.map((insight) => (
							<div
								key={insight.title}
								className="flex flex-col gap-2 border-l-2 border-accent-blue pl-6"
							>
								<h3 className="font-heading text-lg md:text-xl font-bold uppercase tracking-tight text-primary-dark">
									{insight.title}
								</h3>
								<p className="font-sans text-sm md:text-base text-text-muted-1 leading-relaxed">
									{insight.text}
								</p>
							</div>
						))}
					</div>
				</div>

				{/* Right Column: Parallax staggered images */}
				<div ref={rightColRef} className="flex flex-col gap-12 md:gap-20">
					<div className="relative aspect-[4/5] w-full md:w-[90%] self-end overflow-hidden rounded-lg bg-primary-dark/5 shadow-xl">
						<img
							src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80"
							alt="Studio session"
							className="w-full h-full object-cover filter grayscale contrast-110"
						/>
						<div className="absolute bottom-4 left-4 font-sans text-xs text-primary-light/60">
							[ 01 / DIRECT ACCESS ]
						</div>
					</div>

					<div className="relative aspect-square w-full md:w-[90%] self-start overflow-hidden rounded-lg bg-primary-dark/5 shadow-xl md:translate-x-[-10%]">
						<img
							src="https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=600&q=80"
							alt="Design review"
							className="w-full h-full object-cover filter grayscale contrast-110"
						/>
						<div className="absolute bottom-4 left-4 font-sans text-xs text-primary-light/60">
							[ 02 / FOCUSED WORK ]
						</div>
					</div>

					<div className="relative aspect-[3/4] w-full md:w-[85%] self-end overflow-hidden rounded-lg bg-primary-dark/5 shadow-xl">
						<img
							src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80"
							alt="Code environment"
							className="w-full h-full object-cover filter grayscale contrast-110"
						/>
						<div className="absolute bottom-4 left-4 font-sans text-xs text-primary-light/60">
							[ 03 / OUTCOMES FIRST ]
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
