import { motion } from "framer-motion";
import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";

const competencies = [
	{
		num: "01",
		name: "POSITIONING & MESSAGING",
		desc: "Clarify what you do, who it's for, and why it matters. We define the offer, the audience, and the language that makes the right people act.",
		image:
			"https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
	},
	{
		num: "02",
		name: "WEBSITE DESIGN & BUILD",
		desc: "Responsive, fast, and built to convert. Every page is designed to move a visitor from curiosity to contact — no wasted real estate.",
		image:
			"https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=600&q=80",
	},
	{
		num: "03",
		name: "LEAD CAPTURE SYSTEMS",
		desc: "Forms, flows, and CRM integrations that ensure no lead falls through. We wire your site into a structured intake process that works while you sleep.",
		image:
			"https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&w=600&q=80",
	},
	{
		num: "04",
		name: "WORKFLOW AUTOMATION",
		desc: "We map and automate the manual steps between a lead arriving and a contract being signed — follow-ups, onboarding, proposals, and more.",
		image:
			"https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
	},
	{
		num: "05",
		name: "DIGITAL INFRASTRUCTURE",
		desc: "Backend systems, hosting architecture, and technical foundations that support growth without breaking. Reliable by design, not by accident.",
		image:
			"https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=600&q=80",
	},
];

export default function MaskingAccordion() {
	const [activeItem, setActiveItem] = useState<{
		active: boolean;
		index: number;
	}>({
		active: false,
		index: 0,
	});

	const modalContainerRef = useRef<HTMLDivElement>(null);
	const sectionRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const modalContainer = modalContainerRef.current;
		const section = sectionRef.current;
		if (!modalContainer || !section) return;

		// Move modal container smoothly with mouse
		const xMove = gsap.quickTo(modalContainer, "left", {
			duration: 0.8,
			ease: "power3",
		});
		const yMove = gsap.quickTo(modalContainer, "top", {
			duration: 0.8,
			ease: "power3",
		});

		const handleMouseMove = (e: MouseEvent) => {
			const rect = section.getBoundingClientRect();
			// Position relative to the section element to keep alignment perfect
			const relativeX = e.clientX - rect.left;
			const relativeY = e.clientY - rect.top;

			// Shift cursor to offset center of the floating modal
			xMove(relativeX - 150);
			yMove(relativeY - 120);
		};

		section.addEventListener("mousemove", handleMouseMove);
		return () => {
			section.removeEventListener("mousemove", handleMouseMove);
		};
	}, []);

	const scaleAnimation = {
		initial: { scale: 0, x: "-50%", y: "-50%" },
		enter: {
			scale: 1,
			x: "0%",
			y: "0%",
			transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] },
		},
		closed: {
			scale: 0,
			x: "-50%",
			y: "-50%",
			transition: { duration: 0.4, ease: [0.32, 0, 0.67, 0] },
		},
	};

	return (
		<section
			ref={sectionRef}
			className="relative w-full bg-primary-light text-primary-dark py-24 md:py-36 px-6 md:px-24 select-none overflow-hidden"
		>
			<div className="max-w-6xl mx-auto flex flex-col gap-12 relative z-10">
				{/* Section Header */}
				<div className="flex flex-col gap-2">
					<span className="font-sans text-xs font-bold tracking-widest text-text-muted-1 uppercase">
						[ SERVICES ]
					</span>
					<h2 className="font-heading text-3xl md:text-5xl font-extrabold uppercase tracking-tighter">
						WHAT WE
						<br />
						DELIVER
					</h2>
				</div>

				{/* Competencies List */}
				<div className="flex flex-col border-t border-primary-dark/20 mt-8">
					{competencies.map((comp, idx) => (
						// biome-ignore lint/a11y/noStaticElementInteractions: list items are interactive overlays
						<div
							key={comp.name}
							className="group flex flex-col md:flex-row md:items-center justify-between py-10 border-b border-primary-dark/20 transition-all duration-300 hover:pl-4 hover:pr-4 cursor-pointer"
							onMouseEnter={() => setActiveItem({ active: true, index: idx })}
							onMouseLeave={() => setActiveItem({ active: false, index: idx })}
							data-cursor="mask"
						>
							{/* Left Column: Number + Name */}
							<div className="flex items-center gap-6 md:gap-12 pointer-events-none">
								<span className="font-serif text-lg md:text-xl italic text-text-muted-1">
									{comp.num}
								</span>
								<h3 className="font-heading text-2xl md:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight transition-colors duration-300 group-hover:text-accent-blue">
									{comp.name}
								</h3>
							</div>

							{/* Right Column: Description */}
							<div className="mt-4 md:mt-0 max-w-sm pointer-events-none">
								<p className="font-sans text-sm md:text-base text-text-muted-1">
									{comp.desc}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>

			{/* Floating Project Gallery Modal */}
			<motion.div
				ref={modalContainerRef}
				variants={scaleAnimation}
				initial="initial"
				animate={activeItem.active ? "enter" : "closed"}
				className="absolute top-0 left-0 pointer-events-none z-20 w-[300px] h-[240px] overflow-hidden rounded-lg shadow-2xl bg-primary-dark border border-primary-light/10"
			>
				<div
					style={{
						transform: `translateY(${activeItem.index * -100}%)`,
						transition: "transform 0.5s cubic-bezier(0.76, 0, 0.24, 1)",
					}}
					className="w-full h-full"
				>
					{competencies.map((comp) => (
						<div
							key={comp.name}
							className="w-full h-full flex items-center justify-center relative overflow-hidden"
						>
							<img
								src={comp.image}
								alt={comp.name}
								className="w-full h-full object-cover filter grayscale contrast-110"
							/>
						</div>
					))}
				</div>
			</motion.div>
		</section>
	);
}
