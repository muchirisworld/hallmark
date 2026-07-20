import { gsap } from "gsap";
import { useEffect, useRef } from "react";

interface PreloaderProps {
	onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
	const containerRef = useRef<HTMLDivElement>(null);
	const iconRef = useRef<SVGSVGElement>(null);
	const textRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const ctx = gsap.context(() => {
			const tl = gsap.timeline({
				onComplete: () => {
					onComplete();
				},
			});

			// Step 1: Icon scales and fades in
			tl.fromTo(
				iconRef.current,
				{ scale: 0.8, opacity: 0 },
				{ scale: 1, opacity: 1, duration: 1.2, ease: "power2.out" },
			);

			// Step 2: Typography un-blurs and reveals letter-by-letter
			const chars = textRef.current?.querySelectorAll(".char-span");
			if (chars && chars.length > 0) {
				tl.fromTo(
					chars,
					{ filter: "blur(12px)", opacity: 0, y: 10 },
					{
						filter: "blur(0px)",
						opacity: 1,
						y: 0,
						stagger: 0.06,
						duration: 0.8,
						ease: "power2.out",
					},
					"-=0.6",
				);
			} else {
				tl.fromTo(
					textRef.current,
					{ filter: "blur(12px)", opacity: 0, y: 10 },
					{
						filter: "blur(0px)",
						opacity: 1,
						y: 0,
						duration: 0.8,
						ease: "power2.out",
					},
					"-=0.4",
				);
			}

			// Step 3: Slide preloader container vertically out of view
			gsap.registerEase("meridianEase", (t: number) => {
				return t < 0.5 ? (2 * t) ** 4 / 2 : 1 - (-2 * t + 2) ** 4 / 2;
			});

			tl.to(
				containerRef.current,
				{
					yPercent: -100,
					duration: 1.2,
					ease: "meridianEase",
				},
				"+=0.6",
			);
		});

		return () => ctx.revert();
	}, [onComplete]);

	return (
		<div
			ref={containerRef}
			className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-primary-dark text-primary-light"
		>
			<div className="flex flex-col items-center gap-6">
				{/* Logo Icon: Two intersecting semi-circles */}
				<svg
					ref={iconRef}
					viewBox="0 0 100 100"
					className="size-24 text-accent-blue"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.5"
				>
					<title>The Company Logo</title>
					{/* Left semi-circle */}
					<path d="M 42,20 A 30,30 0 0,0 42,80" />
					{/* Right semi-circle */}
					<path d="M 58,20 A 30,30 0 0,1 58,80" />
					{/* Central vertical axis */}
					<line x1="50" y1="12" x2="50" y2="88" strokeDasharray="3,3" />
				</svg>

				<div
					ref={textRef}
					className="font-heading text-2xl font-bold tracking-[0.4em] uppercase text-primary-light select-none flex"
				>
					{"THE COMPANY".split("").map((char, i) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: stable character list
						<span key={i} className="char-span inline-block">
							{char === " " ? "\u00A0" : char}
						</span>
					))}
				</div>
			</div>
		</div>
	);
}
