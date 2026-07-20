import { Link } from "@tanstack/react-router";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

if (typeof window !== "undefined") {
	gsap.registerPlugin(ScrollTrigger);
}

const projects = [
	{
		id: "norr-systems",
		title: "NORR SYSTEMS",
		subtitle: "Web Platform & Lead System, 2024",
		image:
			"https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
	},
	{
		id: "atlas-coffee",
		title: "ATLAS COFFEE",
		subtitle: "Brand & Acquisition Flow, 2025",
		image:
			"https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=800&q=80",
	},
	{
		id: "kinetic-labs",
		title: "KINETIC LABS",
		subtitle: "Product Site & Onboarding, 2025",
		image:
			"https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&w=800&q=80",
	},
	{
		id: "apex-fabric",
		title: "APEX FABRIC",
		subtitle: "Systems & Automation, 2026",
		image:
			"https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
	},
];

export default function HorizontalPortfolio() {
	const containerRef = useRef<HTMLDivElement>(null);
	const scrollSectionRef = useRef<HTMLDivElement>(null);
	const cardRefs = useRef<(HTMLElement | null)[]>([]);

	useEffect(() => {
		const container = containerRef.current;
		const scrollSection = scrollSectionRef.current;
		if (!container || !scrollSection) return;

		const cleanups: (() => void)[] = [];

		const ctx = gsap.context(() => {
			// Calculate scroll width
			const getScrollAmount = () => {
				return -(scrollSection.scrollWidth - window.innerWidth);
			};

			// Set up the horizontal translation scroll trigger
			gsap.to(scrollSection, {
				x: getScrollAmount,
				ease: "none",
				scrollTrigger: {
					trigger: container,
					start: "top top",
					end: () => `+=${scrollSection.scrollWidth - window.innerWidth}`,
					pin: true,
					scrub: 0.1, // sync closer with Lenis scroll
					anticipatePin: 1, // smooth layout shift pin jump
					invalidateOnRefresh: true,
					onUpdate: (self) => {
						const velocity = self.getVelocity();
						const skew = gsap.utils.clamp(-10, 10, -velocity / 120);
						gsap.to(".portfolio-card", {
							skewX: skew,
							duration: 0.5,
							ease: "power2.out",
							overwrite: "auto",
						});
					},
				},
			});

			// Card hover low-pass mouse parallax setup
			cardRefs.current.forEach((card) => {
				if (!card) return;
				const img = card.querySelector(".parallax-img") as HTMLElement;
				if (!img) return;

				const handleMouseMove = (e: MouseEvent) => {
					const rect = card.getBoundingClientRect();
					const relX = (e.clientX - rect.left) / rect.width - 0.5;
					const relY = (e.clientY - rect.top) / rect.height - 0.5;

					// Animate position of image slightly opposite/aligned to mouse with ease
					gsap.to(img, {
						x: relX * 25,
						y: relY * 25,
						duration: 0.5,
						ease: "power2.out",
					});
				};

				const handleMouseEnter = () => {
					gsap.to(img, {
						scale: 1.05,
						duration: 0.6,
						ease: "power2.out",
					});
				};

				const handleMouseLeave = () => {
					gsap.to(img, {
						x: 0,
						y: 0,
						scale: 1.0,
						duration: 0.6,
						ease: "power2.out",
					});
				};

				card.addEventListener("mousemove", handleMouseMove);
				card.addEventListener("mouseenter", handleMouseEnter);
				card.addEventListener("mouseleave", handleMouseLeave);

				cleanups.push(() => {
					card.removeEventListener("mousemove", handleMouseMove);
					card.removeEventListener("mouseenter", handleMouseEnter);
					card.removeEventListener("mouseleave", handleMouseLeave);
				});
			});
		});

		return () => {
			for (const cb of cleanups) {
				cb();
			}
			ctx.revert();
		};
	}, []);

	return (
		<div
			ref={containerRef}
			className="relative h-screen bg-primary-light text-primary-dark overflow-hidden"
		>
			{/* Horizontal scroll container */}
			<div
				ref={scrollSectionRef}
				className="flex items-center h-full px-12 md:px-24 gap-12 whitespace-nowrap"
				style={{ willChange: "transform" }}
			>
				{/* Intro Panel */}
				<div className="flex flex-col justify-center min-w-[300px] md:min-w-[450px] shrink-0 select-none">
					<span className="font-sans text-xs font-bold tracking-widest text-text-muted-1 uppercase">
						[ SELECTED WORK. ]
					</span>
					<h2 className="font-heading text-4xl md:text-6xl font-extrabold uppercase mt-4 tracking-tighter">
						CLIENT
						<br />
						RESULTS
					</h2>
					<p className="font-serif text-base md:text-lg italic text-text-muted-1 mt-6 lowercase">
						scroll to see what we built.
					</p>
				</div>

				{/* Project Cards */}
				{projects.map((project, idx) => (
					<Link
						key={project.title}
						to="/projects/$projectId"
						params={{ projectId: project.id }}
						ref={(el) => {
							cardRefs.current[idx] = el;
						}}
						className="portfolio-card relative flex flex-col justify-center min-w-[320px] md:min-w-[550px] shrink-0 select-none cursor-pointer group block"
					>
						{/* Aspect ratio frame */}
						<div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-primary-dark/5">
							<img
								src={project.image}
								alt={project.title}
								className="parallax-img absolute inset-0 w-full h-full object-cover filter grayscale contrast-115 transition-all duration-300 group-hover:scale-105"
								style={{ transform: "scale(1.0)" }}
							/>
						</div>
						{/* Metadata overlay */}
						<div className="flex justify-between items-start mt-6">
							<h3 className="font-heading text-lg md:text-xl font-bold uppercase tracking-tight group-hover:text-accent-blue transition-colors duration-300">
								{project.title}
							</h3>
							<span className="font-sans text-xs font-bold tracking-wider text-text-muted-1 uppercase">
								{project.subtitle}
							</span>
						</div>
					</Link>
				))}
			</div>
		</div>
	);
}
