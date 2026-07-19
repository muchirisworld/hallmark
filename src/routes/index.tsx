import { createFileRoute } from "@tanstack/react-router";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, useRef, useState } from "react";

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

		lenis.on("scroll", ScrollTrigger.update);

		const tickHandler = (time: number) => {
			lenis.raf(time * 1000);
		};
		gsap.ticker.add(tickHandler);

		lenis.on("scroll", (e) => {
			setScrollPercent(Math.round((e.progress || 0) * 100));
		});

		return () => {
			lenis.destroy();
			gsap.ticker.remove(tickHandler);
		};
	}, [isPreloaded]);

	// Theme orchestrator ScrollTriggers
	useEffect(() => {
		if (!isPreloaded) return;

		const ctx = gsap.context(() => {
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

				{/* Content corners */}
				<div className="absolute inset-6 md:inset-8 flex flex-col justify-between h-[calc(100%-3rem)] md:h-[calc(100%-4rem)]">
					{/* Top Row */}
					<div className="flex justify-between items-center w-full font-heading text-xs font-bold tracking-widest uppercase">
						{/* Logo */}
						<a
							href="/"
							className="pointer-events-auto flex items-center gap-3 group"
						>
							<svg
								viewBox="0 0 100 100"
								className="size-5 text-accent-blue"
								fill="none"
								stroke="currentColor"
								strokeWidth="2.5"
							>
								<title>Meridian Brand Icon</title>
								<path d="M 42,20 A 30,30 0 0,0 42,80" />
								<path d="M 58,20 A 30,30 0 0,1 58,80" />
								<line x1="50" y1="12" x2="50" y2="88" strokeDasharray="3,3" />
							</svg>
							<span className="group-hover:text-accent-blue transition-colors duration-300">
								MERIDIAN
							</span>
						</a>

						{/* Menu Navigation */}
						<nav className="hidden md:flex gap-8">
							<a
								href="#work"
								className="pointer-events-auto hover:text-accent-blue transition-colors duration-300"
							>
								WORK
							</a>
							<a
								href="#services"
								className="pointer-events-auto hover:text-accent-blue transition-colors duration-300"
							>
								SERVICES
							</a>
							<a
								href="#studio"
								className="pointer-events-auto hover:text-accent-blue transition-colors duration-300"
							>
								STUDIO
							</a>
							<a
								href="#archive"
								className="pointer-events-auto hover:text-accent-blue transition-colors duration-300"
							>
								ARCHIVE
							</a>
							<a
								href="#contact"
								className="pointer-events-auto hover:text-accent-blue transition-colors duration-300"
							>
								CONTACT
							</a>
						</nav>
					</div>

					{/* Bottom Row */}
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
				{/* Section 1: Hero WebGL */}
				<HeroWebGL />

				{/* Section 2: Manifesto & Stats */}
				<div id="manifesto-section" ref={manifestoRef}>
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
					<Testimonials />
				</div>

				{/* Section 8: Footers & spring CTA */}
				<div id="contact">
					<FooterCTA />
				</div>
			</main>
		</div>
	);
}
