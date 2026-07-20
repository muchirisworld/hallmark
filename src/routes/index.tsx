import { createFileRoute } from "@tanstack/react-router";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, useRef, useState } from "react";

import BackgroundParallax from "@/components/BackgroundParallax";
import BentoGrid from "@/components/BentoGrid";
import CustomCursor from "@/components/CustomCursor";
import FieldNotesCollage from "@/components/FieldNotesCollage";
import FooterCTA from "@/components/FooterCTA";
import HeroWebGL from "@/components/HeroWebGL";
import HorizontalPortfolio from "@/components/HorizontalPortfolio";
import ManifestoStats from "@/components/ManifestoStats";
import MaskingAccordion from "@/components/MaskingAccordion";
import Preloader from "@/components/Preloader";
import Testimonials from "@/components/Testimonials";

if (typeof window !== "undefined") {
	gsap.registerPlugin(ScrollTrigger);
}

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	const [isPreloaded, setIsPreloaded] = useState(false);
	const [isDarkTheme, setIsDarkTheme] = useState(true);
	const [scrollPercent, setScrollPercent] = useState(0);

	const manifestoRef = useRef<HTMLDivElement>(null);
	const testimonialsRef = useRef<HTMLDivElement>(null);

	// Smooth Scroll integration via Lenis
	useEffect(() => {
		if (!isPreloaded) return;

		const lenis = new Lenis({
			duration: 1.2,
			easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
			smoothWheel: true,
		});

		// @ts-expect-error
		window.lenis = lenis;

		lenis.on("scroll", ScrollTrigger.update);

		const tickHandler = (time: number) => {
			lenis.raf(time * 1000);
		};
		gsap.ticker.add(tickHandler);

		lenis.on("scroll", (e) => {
			setScrollPercent(Math.round((e.progress || 0) * 100));
		});

		return () => {
			// @ts-expect-error
			window.lenis = undefined;
			lenis.destroy();
			gsap.ticker.remove(tickHandler);
		};
	}, [isPreloaded]);

	// Theme orchestrator ScrollTriggers
	useEffect(() => {
		if (!isPreloaded) return;

		const ctx = gsap.context(() => {
			// Parallax curtain effect: scale down and fade out hero as manifesto section slides over it
			gsap.to(".hero-sticky-container", {
				scale: 0.94,
				opacity: 0.4,
				ease: "none",
				scrollTrigger: {
					trigger: "#manifesto-section",
					start: "top bottom",
					end: "top top",
					scrub: true,
				},
			});

			// Transition from dark to light theme at the start of Manifesto section
			ScrollTrigger.create({
				trigger: "#manifesto-section",
				start: "top 40%",
				onEnter: () => setIsDarkTheme(false),
				onLeaveBack: () => setIsDarkTheme(true),
			});

			// Transition back to dark theme at the start of Testimonials section
			ScrollTrigger.create({
				trigger: "#testimonials-section",
				start: "top 45%",
				onEnter: () => setIsDarkTheme(true),
				onLeaveBack: () => setIsDarkTheme(false),
			});
		});

		return () => ctx.revert();
	}, [isPreloaded]);

	return (
		<div className="relative min-h-screen overflow-x-hidden bg-primary-dark">
			{/* Custom Mouse Cursor */}
			<CustomCursor />

			{/* Preloader Screen */}
			{!isPreloaded && <Preloader onComplete={() => setIsPreloaded(true)} />}

			{/* Viewport Border Grid (Fixed metadata overlay) */}
			<div
				className={`fixed inset-0 pointer-events-none z-40 transition-colors duration-700 ${
					isDarkTheme ? "text-primary-light" : "text-primary-dark"
				}`}
			>
				{/* Thin viewport border lines */}
				<div className="absolute inset-4 md:inset-6 border border-current opacity-10 transition-all duration-700" />

				{/* Bottom metadata row — logo lives in the global Header */}
				<div className="absolute inset-6 md:inset-8 flex flex-col justify-end h-[calc(100%-3rem)] md:h-[calc(100%-4rem)]">
					<div className="flex justify-between items-end w-full font-sans text-[10px] tracking-widest uppercase">
						<span>[ NYC {"//"} GMT-4 ]</span>
						<span>
							[ SCROLL PROGRESS {"//"} {scrollPercent}% ]
						</span>
					</div>
				</div>
			</div>

			{/* Main Page Content wrapper */}
			<main
				className={`transition-opacity duration-500 ${isPreloaded ? "opacity-100" : "opacity-0"}`}
			>
				{/* Section 1: Hero Sticky Layer */}
				<div className="hero-sticky-container sticky top-0 z-0 h-screen w-full overflow-hidden origin-center">
					<HeroWebGL isPreloaded={isPreloaded} />
				</div>

				{/* Section 2: Manifesto & Stats (Curtain layer sliding over hero) */}
				<div
					id="manifesto-section"
					ref={manifestoRef}
					className="relative z-10 shadow-[0_-30px_70px_rgba(0,0,0,0.7)]"
				>
					<ManifestoStats onThemeFlip={setIsDarkTheme} />
				</div>

				{/* Section 3: Horizontal Portfolio Case Studies */}
				<div id="work">
					<HorizontalPortfolio />
				</div>

				{/* Section 4: Capabilities Accordion */}
				<div id="services">
					<MaskingAccordion />
				</div>

				{/* Section 5: Bento Grid insights */}
				<div id="studio">
					<BentoGrid />
				</div>

				{/* Section 6: Interactive collage */}
				<div id="archive">
					<FieldNotesCollage />
				</div>

				{/* Section 7: Dark Testimonials */}
				<div id="testimonials-section" ref={testimonialsRef}>
					<BackgroundParallax imageUrl="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80">
						<Testimonials />
					</BackgroundParallax>
				</div>

				{/* Section 8: Footers & spring CTA */}
				<div id="contact">
					<FooterCTA />
				</div>
			</main>
		</div>
	);
}
