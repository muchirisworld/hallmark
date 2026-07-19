import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

if (typeof window !== "undefined") {
	gsap.registerPlugin(ScrollTrigger);
}

const images = [
	{
		src: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=400&q=80",
		label: "NOTE_08 // VECTORS",
		pos: { top: "10%", left: "10%", width: "220px", height: "280px" },
		depth: 0.8, // floats slower (heavy/deep background layer)
	},
	{
		src: "https://images.unsplash.com/photo-1501472312651-726afd116ff1?auto=format&fit=crop&w=400&q=80",
		label: "NOTE_12 // GEOMETRY",
		pos: { top: "15%", right: "8%", width: "280px", height: "200px" },
		depth: 1.5, // floats faster (closer foreground layer)
	},
	{
		src: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=400&q=80",
		label: "NOTE_19 // LIGHT",
		pos: { bottom: "12%", left: "12%", width: "240px", height: "240px" },
		depth: 1.0, // standard layer
	},
	{
		src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80",
		label: "NOTE_22 // CONTRAST",
		pos: { bottom: "10%", right: "12%", width: "230px", height: "300px" },
		depth: 1.25, // medium-fast layer
	},
	{
		src: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&w=400&q=80",
		label: "NOTE_45 // STRUCT",
		pos: { top: "42%", left: "40%", width: "300px", height: "220px" },
		depth: 0.6, // very slow background layer
	},
];

export default function FieldNotesCollage() {
	const containerRef = useRef<HTMLDivElement>(null);
	const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;

		const cleanups: (() => void)[] = [];

		const ctx = gsap.context(() => {
			// 1. Entry stagger animation on scroll intersection
			gsap.fromTo(
				imageRefs.current.filter(Boolean),
				{ opacity: 0, y: 120, scale: 0.95 },
				{
					opacity: 1,
					y: 0,
					scale: 1,
					duration: 1.2,
					stagger: 0.08,
					ease: "power3.out",
					scrollTrigger: {
						trigger: container,
						start: "top 60%",
						toggleActions: "play none none none",
					},
				},
			);

			// 2. Global Mouse movement shifts container (inertia physics)
			const handleGlobalMouseMove = (e: MouseEvent) => {
				const rect = container.getBoundingClientRect();
				const mouseX = e.clientX - rect.left;
				const mouseY = e.clientY - rect.top;

				imageRefs.current.forEach((imgNode, idx) => {
					if (!imgNode) return;

					// Find the center of the image relative to the container
					const imgRect = imgNode.getBoundingClientRect();
					const imgCenterX = imgRect.left - rect.left + imgRect.width / 2;
					const imgCenterY = imgRect.top - rect.top + imgRect.height / 2;

					// Calculate vector from mouse to image center
					const dx = imgCenterX - mouseX;
					const dy = imgCenterY - mouseY;
					const distance = Math.sqrt(dx * dx + dy * dy);

					const depth = images[idx]?.depth || 1.0;
					const strength = 2000;
					const forceX =
						(dx / (distance + 120)) * (strength / (distance + 50)) * depth;
					const forceY =
						(dy / (distance + 120)) * (strength / (distance + 50)) * depth;

					// Shift x and y translate smoothly
					gsap.to(imgNode, {
						x: forceX,
						y: forceY,
						duration: 0.7,
						ease: "power2.out",
					});
				});
			};

			const handleGlobalMouseLeave = () => {
				// Revert global translations
				imageRefs.current.forEach((imgNode) => {
					if (!imgNode) return;
					gsap.to(imgNode, {
						x: 0,
						y: 0,
						duration: 0.8,
						ease: "power2.out",
					});
				});
			};

			container.addEventListener("mousemove", handleGlobalMouseMove);
			container.addEventListener("mouseleave", handleGlobalMouseLeave);

			cleanups.push(() => {
				container.removeEventListener("mousemove", handleGlobalMouseMove);
				container.removeEventListener("mouseleave", handleGlobalMouseLeave);
			});

			// 3. Local hover 3D tilt animation for each individual card node
			imageRefs.current.forEach((imgNode) => {
				if (!imgNode) return;

				const handleCardMouseMove = (e: MouseEvent) => {
					const rect = imgNode.getBoundingClientRect();
					const cardX = e.clientX - rect.left - rect.width / 2;
					const cardY = e.clientY - rect.top - rect.height / 2;

					// Tilt proportional to mouse coordinate
					gsap.to(imgNode, {
						rotateY: (cardX / (rect.width / 2)) * 12,
						rotateX: -(cardY / (rect.height / 2)) * 12,
						scale: 1.05,
						boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
						transformPerspective: 1000,
						duration: 0.3,
						ease: "power2.out",
						overwrite: "auto",
					});
				};

				const handleCardMouseLeave = () => {
					// Revert 3D tilts and scales
					gsap.to(imgNode, {
						rotateX: 0,
						rotateY: 0,
						scale: 1.0,
						boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
						duration: 0.5,
						ease: "power2.out",
						overwrite: "auto",
					});
				};

				imgNode.addEventListener("mousemove", handleCardMouseMove);
				imgNode.addEventListener("mouseleave", handleCardMouseLeave);

				cleanups.push(() => {
					imgNode.removeEventListener("mousemove", handleCardMouseMove);
					imgNode.removeEventListener("mouseleave", handleCardMouseLeave);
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
		<section
			ref={containerRef}
			className="w-full h-[100vh] bg-primary-light text-primary-dark py-20 px-6 md:px-24 select-none relative overflow-hidden flex flex-col justify-between"
		>
			{/* Title Header */}
			<div className="flex flex-col gap-2 z-10">
				<span className="font-sans text-xs font-bold tracking-widest text-text-muted-1 uppercase">
					[ ARCHIVES ]
				</span>
				<h2 className="font-heading text-3xl md:text-5xl font-extrabold uppercase tracking-tighter">
					FIELD NOTES
				</h2>
			</div>

			{/* Masonry Scattered Canvas Area */}
			<div className="absolute inset-0 w-full h-full pointer-events-none">
				{images.map((img, idx) => (
					<div
						key={img.label}
						ref={(el) => {
							imageRefs.current[idx] = el;
						}}
						className="absolute flex flex-col gap-2 pointer-events-auto group cursor-pointer shadow-md rounded transition-shadow duration-300"
						style={{
							top: img.pos.top,
							left: img.pos.left,
							right: img.pos.right,
							bottom: img.pos.bottom,
							width: img.pos.width,
							height: img.pos.height,
							willChange: "transform",
						}}
					>
						{/* Image Box */}
						<div className="w-full h-full overflow-hidden rounded bg-primary-dark/5 border border-primary-dark/5">
							<img
								src={img.src}
								alt={img.label}
								className="w-full h-full object-cover filter grayscale contrast-110"
							/>
						</div>
						{/* Minimal label under image */}
						<span className="font-sans text-[9px] font-bold tracking-widest text-text-muted-1 uppercase">
							{img.label}
						</span>
					</div>
				))}
			</div>

			{/* Bottom Footer Label */}
			<div className="flex justify-between items-end w-full z-10">
				<span className="font-serif text-sm italic text-text-muted-1 lowercase">
					interactive physics canvas
				</span>
				<span className="font-sans text-[10px] font-bold tracking-widest text-text-muted-1 uppercase">
					©2026 MERIDIAN
				</span>
			</div>
		</section>
	);
}
