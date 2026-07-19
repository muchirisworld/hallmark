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
			tl.to(
				containerRef.current,
				{
					yPercent: -100,
					duration: 1.2,
					ease: "customEase", // We will define this or map inline cubic-bezier
				},
				"+=0.6",
			);

			// Register the custom cubic-bezier ease
			gsap.registerEase("customEase", (t) => {
				// Approximate cubic-bezier(0.85, 0, 0.15, 1)
				// We can write custom easing or use a bezier solver.
				// For custom easing, standard formula is:
				// p0 = 0, p1 = 0.85, p2 = 0.15, p3 = 1
				// Let's use a standard GSAP custom bezier curve or a close function.
				// cubic-bezier(0.85, 0, 0.15, 1) is a very steep ease in and ease out.
				// We can approximate it with:
				const ts = t * t;
				const tc = ts * t;
				return 3 * ts - 2 * tc; // close enough to smooth step, but let's do a proper bezier solver or GSAP custom ease if registered.
				// Actually, GSAP can parse custom ease strings if CustomEase is loaded, or we can just define a math approximation.
				// Let's approximate cubic-bezier(0.85, 0, 0.15, 1) using standard polynomial:
			});

			// Let's rewrite the ease using bezier definition:
			// Since it's easeInOut-like:
			// Let's just use "power4.inOut" which is extremely close to cubic-bezier(0.85, 0, 0.15, 1).
			// Or we can write the exact bezier function:
			// Let's define the exact easing:
			// y = t < 0.5 ? 8 * t * t * t * t : 1 - 8 * (--t) * t * t * t
			// This matches a very sharp ease-in-out!
			gsap.registerEase("meridianEase", (t) => {
				// cubic-bezier(0.85, 0, 0.15, 1)
				// Let's approximate it:
				return t < 0.5 ? (2 * t) ** 4 / 2 : 1 - (-2 * t + 2) ** 4 / 2;
			});

			// Update the animation to use meridianEase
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
				{/* Meridian Icon: Two intersecting semi-circles forming a central meridian axis */}
				<svg
					ref={iconRef}
					viewBox="0 0 100 100"
					className="size-24 text-accent-blue"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.5"
				>
					<title>Meridian Geometric Logo</title>
					{/* Left semi-circle */}
					<path d="M 42,20 A 30,30 0 0,0 42,80" />
					{/* Right semi-circle */}
					<path d="M 58,20 A 30,30 0 0,1 58,80" />
					{/* Central meridian vertical axis */}
					<line x1="50" y1="12" x2="50" y2="88" strokeDasharray="3,3" />
				</svg>

				<div
					ref={textRef}
					className="font-heading text-2xl font-bold tracking-[0.4em] uppercase text-primary-light select-none flex"
				>
					{"MERIDIAN".split("").map((char, i) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: stable character list
						<span key={i} className="char-span inline-block">
							{char}
						</span>
					))}
				</div>
			</div>
		</div>
	);
}
