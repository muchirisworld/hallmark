import { createFileRoute, Link } from "@tanstack/react-router";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
	ArrowLeft,
	CheckCircle2,
	ChevronRight,
	Cpu,
	Play,
	RefreshCw,
	Sliders,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

if (typeof window !== "undefined") {
	gsap.registerPlugin(ScrollTrigger);
}

export const Route = createFileRoute("/projects/$projectId")({
	component: ProjectDetails,
});

// Rich Project Data
const projectData: Record<
	string,
	{
		id: string;
		title: string;
		subtitle: string;
		year: string;
		client: string;
		role: string;
		services: string[];
		themeColor: string;
		textColor: string;
		bgColor: string;
		tag: string;
		heroImage: string;
		overview: string;
		challenge: string;
		solution: string;
		metrics: { label: string; value: string }[];
	}
> = {
	"norr-systems": {
		id: "norr-systems",
		title: "NORR SYSTEMS",
		subtitle: "Brand Identity & Industrial Interface Design",
		year: "2024",
		client: "Norr Systems AS",
		role: "Lead Design Agency",
		services: [
			"Visual Identity",
			"Design System",
			"Maritime Controls",
			"Hardware Integration",
		],
		themeColor: "#1A4BFF", // Accent Blue
		textColor: "text-white",
		bgColor: "bg-[#0A0B0E]",
		tag: "MARITIME ENGINE AUTOMATION",
		heroImage:
			"https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
		overview:
			"Norr Systems engineers high-reliability maritime automation controllers. We designed a visual language and interface system that translates the heavy mechanical reality of industrial shipping into precise, high-performance software aesthetics.",
		challenge:
			"Industrial automation software is notorious for cluttered interfaces and poor readability. Norr Systems required a robust design system that works flawlessly on high-vibration bridge screens in low-light environments.",
		solution:
			"We engineered a modular maritime dashboard with high-contrast indicator tracks, tactile UI controls, and a brutalist brand identity that reflects the raw power of ship engines.",
		metrics: [
			{ label: "Bridge Operator Response Time", value: "-42%" },
			{ label: "System Status Scannability", value: "99.8%" },
			{ label: "Custom Hardware Modules Designed", value: "24" },
		],
	},
	"atlas-coffee": {
		id: "atlas-coffee",
		title: "ATLAS COFFEE",
		subtitle: "Tactile Packaging & Sensory Mapping System",
		year: "2025",
		client: "Atlas Roasters Co.",
		role: "Packaging & Art Direction",
		services: [
			"Packaging Design",
			"Sensory Mapping System",
			"Typography Purity",
			"Illustration",
		],
		themeColor: "#C86446", // Terracotta
		textColor: "text-[#2B2A27]",
		bgColor: "bg-[#F7F5F0]", // Cream/Paper
		tag: "SPECIALTY SINGLE-ORIGIN PACKAGING",
		heroImage:
			"https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=1200&q=80",
		overview:
			"Atlas Coffee sources micro-lot specialty coffees from isolated volcanic regions. We created an editorial brand experience and physical packaging concept that treats coffee bag tags as premium topographic maps of flavor profiles.",
		challenge:
			"Specialty coffee shelves are crowded. The packaging needed to feel expensive, physical, and clearly communicate complex flavor profiles and roasting metrics at a glance.",
		solution:
			"We designed a multi-layered label layout using fine linework, variable serif headings, and color-coded sensory bands. The tactile layout feels like structured editorial book-binding.",
		metrics: [
			{ label: "Shelf Standout Purchase Conversion", value: "+38%" },
			{ label: "Packaging Material Sustainability", value: "100%" },
			{ label: "Regional Flavors Mapped", value: "62" },
		],
	},
	"kinetic-labs": {
		id: "kinetic-labs",
		title: "KINETIC LABS",
		subtitle: "High-Fidelity Motion Physics Simulation Engine",
		year: "2025",
		client: "Kinetic Softworks",
		role: "Product Design & WebGL",
		services: [
			"UX/UI Design",
			"Interactive Simulation",
			"WebGL Shader Coding",
			"React Component Library",
		],
		themeColor: "#00FF87", // Phosphor Green
		textColor: "text-white",
		bgColor: "bg-[#050505]", // OLED Black
		tag: "INTERACTIVE PHYSICS SANDBOX",
		heroImage:
			"https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&w=1200&q=80",
		overview:
			"Kinetic Labs is a software suite that simulates physical force distributions for structural engineering. We created a dark, glowing developer interface that visualizes complex spring physics, stress calculations, and matrix equations.",
		challenge:
			"Engineers need to tune parameters like mass, stiffness, and damping, but static dashboards fail to show how these physical forces interact in real-time.",
		solution:
			"We built an ethereal glass workbench UI complete with interactive parameters. We integrated WebGL animations to instantly visualize stress fields and spring compression graphs.",
		metrics: [
			{ label: "Stress Model Calculation Accuracy", value: "99.98%" },
			{ label: "Real-time Simulation Frame Rate", value: "120 FPS" },
			{ label: "Interactive Controls Render Speed", value: "<4ms" },
		],
	},
	"apex-fabric": {
		id: "apex-fabric",
		title: "APEX FABRIC",
		subtitle: "Enterprise Multi-Brand Design System",
		year: "2026",
		client: "Apex Enterprise Group",
		role: "System Architects & Core Developers",
		services: [
			"Design System",
			"Accessibility Audit",
			"React/Tailwind Library",
			"Figma Automation",
		],
		themeColor: "#7B2CBF", // Indigo Purple
		textColor: "text-[#1C1A22]",
		bgColor: "bg-[#FDFCFF]", // Soft Grey-White
		tag: "DESIGN SYSTEMS PLATFORM",
		heroImage:
			"https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
		overview:
			"Apex Fabric is an enterprise-wide design system connecting three distinct B2B SaaS platforms. We designed the core layout grid, typography ratios, WCAG-certified tokens, and responsive web component catalog.",
		challenge:
			"Consistent layout spacing and accessibility compliance were drifting across three remote developer teams working on distinct frameworks.",
		solution:
			"We engineered a single-source token system using modern CSS properties and built a dynamic preview environment where developers can test component state transitions, layout ratios, and contrast ratios on the fly.",
		metrics: [
			{ label: "Developer Component Re-use", value: "+84%" },
			{ label: "Accessibility Audit Score (WCAG AAA)", value: "100%" },
			{ label: "Time-to-Production Deploy", value: "-65%" },
		],
	},
};

function ProjectDetails() {
	const { projectId } = Route.useParams();
	const project = projectData[projectId];

	const containerRef = useRef<HTMLDivElement>(null);
	const heroRef = useRef<HTMLDivElement>(null);
	const contentRef = useRef<HTMLDivElement>(null);

	// Custom state variables for interactive elements
	// 1. Norr Systems
	const [activeSysModule, setActiveSysModule] = useState(0);
	const [sysVibration, setSysVibration] = useState(1.5);
	// 2. Atlas Coffee
	const [tasteAcidity, setTasteAcidity] = useState(60);
	const [tasteBody, setTasteBody] = useState(80);
	const [tasteSweetness, setTasteSweetness] = useState(70);
	const [tasteRegion, setTasteRegion] = useState("Ethiopia");
	// 3. Kinetic Labs
	const [springStiffness, setSpringStiffness] = useState(50);
	const [springDamping, setSpringDamping] = useState(20);
	const [springMass, setSpringMass] = useState(10);
	const [kineticPlay, setKineticPlay] = useState(true);
	// 4. Apex Fabric
	const [fabricTheme, setFabricTheme] = useState<
		"wireframe" | "raw" | "high-fidelity"
	>("high-fidelity");
	const [fabricContrastPass, setFabricContrastPass] = useState(true);

	// Spring visual rendering logic
	const canvasRef = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		if (!project || project.id !== "kinetic-labs" || !canvasRef.current) return;
		const canvas = canvasRef.current;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		let animId: number;
		let t = 0;

		const render = () => {
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			const width = canvas.width;
			const height = canvas.height;

			// Draw grid lines
			ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
			ctx.lineWidth = 1;
			for (let i = 0; i < width; i += 20) {
				ctx.beginPath();
				ctx.moveTo(i, 0);
				ctx.lineTo(i, height);
				ctx.stroke();
			}
			for (let i = 0; i < height; i += 20) {
				ctx.beginPath();
				ctx.moveTo(0, i);
				ctx.lineTo(width, i);
				ctx.stroke();
			}

			// Spring parameters
			const k = springStiffness / 100;
			const c = springDamping / 100;
			const m = springMass / 10;

			// Simple mass-spring-damper oscillator
			const omega = Math.sqrt(Math.max(0.1, k / m));
			const amplitude = 40 * Math.exp(-c * t);
			const y = height / 2 + amplitude * Math.cos(omega * t * 10);

			// Draw Spring path
			ctx.strokeStyle = project.themeColor;
			ctx.lineWidth = 3;
			ctx.beginPath();
			ctx.moveTo(50, height / 2);

			const segments = 24;
			const startX = 50;
			const endX = width - 100;
			const stepX = (endX - startX) / segments;

			for (let i = 0; i <= segments; i++) {
				const x = startX + i * stepX;
				// Add spring winding shape offset
				let offset = 0;
				if (i > 0 && i < segments) {
					offset = i % 2 === 0 ? 30 : -30;
				}
				// Modulate wave height with oscillator value
				const currentY = height / 2 + (offset * (y - height / 2)) / 40;
				ctx.lineTo(x, currentY);
			}

			ctx.stroke();

			// Draw Mass element
			ctx.fillStyle = "#ffffff";
			ctx.strokeStyle = project.themeColor;
			ctx.lineWidth = 2;
			ctx.beginPath();
			ctx.arc(width - 80, y, 15, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();

			if (kineticPlay) {
				t += 0.01;
			}
			animId = requestAnimationFrame(render);
		};

		render();
		return () => cancelAnimationFrame(animId);
	}, [
		project?.id,
		springStiffness,
		springDamping,
		springMass,
		kineticPlay,
		project?.themeColor,
		project,
	]);

	// Animations page loader
	useEffect(() => {
		if (!project) return;
		const ctx = gsap.context(() => {
			// Fade in header and title elements
			gsap.fromTo(
				".reveal-item",
				{ opacity: 0, y: 30, filter: "blur(6px)" },
				{
					opacity: 1,
					y: 0,
					filter: "blur(0px)",
					stagger: 0.1,
					duration: 1.0,
					ease: "power3.out",
				},
			);

			// Pin and scale hero image on scroll
			gsap.fromTo(
				".hero-image-scale",
				{ scale: 1.15 },
				{
					scale: 1.0,
					scrollTrigger: {
						trigger: "#hero-section",
						start: "top top",
						end: "bottom top",
						scrub: true,
					},
				},
			);

			// Reveal sections as they enter viewport
			gsap.utils.toArray<HTMLElement>(".scroll-section").forEach((sec) => {
				gsap.fromTo(
					sec,
					{ opacity: 0, y: 50 },
					{
						opacity: 1,
						y: 0,
						duration: 1.2,
						ease: "power2.out",
						scrollTrigger: {
							trigger: sec,
							start: "top 85%",
							toggleActions: "play none none none",
						},
					},
				);
			});
		}, containerRef);

		return () => ctx.revert();
	}, [project]);

	if (!project) {
		return (
			<div className="flex h-screen flex-col items-center justify-center bg-black text-white">
				<h1 className="font-heading text-2xl font-bold">PROJECT NOT FOUND</h1>
				<Link to="/" className="mt-4 text-accent-blue underline">
					Return to Studio
				</Link>
			</div>
		);
	}

	return (
		<div
			ref={containerRef}
			className={`min-h-screen ${project.bgColor} ${project.textColor} transition-colors duration-500 overflow-x-hidden`}
		>
			{/* Fixed Header & Navigation */}
			<header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-6 backdrop-blur-md border-b border-current/10 bg-black/10">
				<Link
					to="/"
					className="flex items-center gap-2 font-heading text-xs font-bold tracking-widest uppercase hover:text-accent-blue transition-colors duration-300"
				>
					<ArrowLeft className="size-4" />
					BACK TO STUDIO
				</Link>
				<span className="font-sans text-[10px] tracking-widest uppercase opacity-60">
					[ PROJECT {"//"} {project.title} ]
				</span>
				<div className="flex gap-4 font-heading text-xs font-bold tracking-wider">
					{Object.keys(projectData).map((key) => (
						<Link
							key={key}
							to="/projects/$projectId"
							params={{ projectId: key }}
							className={`hover:text-accent-blue uppercase transition-colors duration-300 ${
								projectId === key
									? "underline decoration-2 underline-offset-4"
									: "opacity-40"
							}`}
						>
							{key.split("-")[0]}
						</Link>
					))}
				</div>
			</header>

			{/* Project Hero Section */}
			<section
				id="hero-section"
				ref={heroRef}
				className="relative min-h-[85vh] flex flex-col justify-end pt-32 pb-16 px-6 md:px-24 overflow-hidden border-b border-current/10"
			>
				{/* Parallax Background Image */}
				<div className="absolute inset-0 z-0 bg-black">
					<img
						src={project.heroImage}
						alt={project.title}
						className="hero-image-scale w-full h-full object-cover opacity-35 filter grayscale contrast-115"
					/>
				</div>

				<div className="relative z-10 max-w-5xl">
					<span className="reveal-item inline-block font-sans text-xs font-bold tracking-[0.25em] text-accent-blue uppercase mb-4 bg-accent-blue/10 px-3 py-1 rounded-full border border-accent-blue/20">
						{project.tag}
					</span>
					<h1 className="reveal-item font-heading text-5xl md:text-8xl font-black uppercase tracking-tighter mt-2 leading-none">
						{project.title}
					</h1>
					<p className="reveal-item font-serif text-lg md:text-2xl italic opacity-70 mt-6 max-w-2xl">
						{project.subtitle}
					</p>

					{/* Spec bar */}
					<div className="reveal-item grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-current/20 pt-8 mt-12 text-xs font-sans">
						<div>
							<span className="opacity-50 block uppercase mb-1">CLIENT</span>
							<span className="font-bold uppercase">{project.client}</span>
						</div>
						<div>
							<span className="opacity-50 block uppercase mb-1">YEAR</span>
							<span className="font-bold">{project.year}</span>
						</div>
						<div>
							<span className="opacity-50 block uppercase mb-1">ROLE</span>
							<span className="font-bold uppercase">{project.role}</span>
						</div>
						<div>
							<span className="opacity-50 block uppercase mb-1">SERVICES</span>
							<span className="font-bold uppercase line-clamp-1">
								{project.services.join(", ")}
							</span>
						</div>
					</div>
				</div>
			</section>

			{/* Narrative Content */}
			<section
				ref={contentRef}
				className="scroll-section py-24 md:py-36 px-6 md:px-24 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16"
			>
				{/* Left metadata */}
				<div className="md:col-span-4 flex flex-col gap-12 border-l border-current/10 pl-8">
					<div>
						<h4 className="font-heading text-xs font-bold tracking-widest text-accent-blue uppercase mb-4">
							[ THE SUMMARY ]
						</h4>
						<p className="font-sans text-sm leading-relaxed opacity-80">
							{project.overview}
						</p>
					</div>

					<div className="flex flex-col gap-6">
						<h4 className="font-heading text-xs font-bold tracking-widest text-accent-blue uppercase">
							[ CAPABILITIES ]
						</h4>
						<ul className="flex flex-wrap gap-2">
							{project.services.map((item) => (
								<li
									key={item}
									className="font-sans text-[10px] font-bold tracking-wider uppercase border border-current/20 rounded-full px-3 py-1 bg-current/5"
								>
									{item}
								</li>
							))}
						</ul>
					</div>
				</div>

				{/* Right detailed writeup */}
				<div className="md:col-span-8 flex flex-col gap-16">
					<div>
						<span className="font-sans text-xs tracking-widest opacity-40 uppercase">
							01 / THE CHALLENGE
						</span>
						<h3 className="font-heading text-2xl md:text-4xl font-bold uppercase mt-4 tracking-tight">
							Solving visual noise and operational friction.
						</h3>
						<p className="font-sans text-base leading-relaxed opacity-80 mt-6">
							{project.challenge}
						</p>
					</div>

					<div>
						<span className="font-sans text-xs tracking-widest opacity-40 uppercase">
							02 / THE SOLUTIONS
						</span>
						<h3 className="font-heading text-2xl md:text-4xl font-bold uppercase mt-4 tracking-tight">
							Precision interfaces engineered with physical intent.
						</h3>
						<p className="font-sans text-base leading-relaxed opacity-80 mt-6">
							{project.solution}
						</p>
					</div>
				</div>
			</section>

			{/* INTERACTIVE EXPERIENCE SHOWCASE SECTION - "SHOW DON'T TELL" */}
			<section className="scroll-section bg-black/40 py-24 md:py-36 px-6 md:px-24 border-y border-current/10">
				<div className="max-w-6xl mx-auto">
					<div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
						<div>
							<span className="font-sans text-xs tracking-widest text-accent-blue font-bold uppercase">
								[ INTERACTIVE EXPERIMENT ]
							</span>
							<h2 className="font-heading text-3xl md:text-5xl font-black uppercase mt-2 tracking-tighter">
								TACTILE SIMULATOR
							</h2>
						</div>
						<p className="font-serif text-sm md:text-base italic max-w-md opacity-60">
							Interact with the components below to preview the specific layout
							engineering, micro-interactions, and response values we designed.
						</p>
					</div>

					{/* 1. NORR SYSTEMS INTERACTIVE DEMO */}
					{project.id === "norr-systems" && (
						<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-black/60 rounded-2xl border border-white/10 p-6 md:p-10">
							<div className="lg:col-span-4 flex flex-col gap-8">
								<h3 className="font-heading text-lg font-bold uppercase border-b border-white/10 pb-4 flex items-center gap-2">
									<Cpu className="text-accent-blue size-5 animate-pulse" />
									ENGINE ENGINE-ROOM 04
								</h3>
								<div className="flex flex-col gap-3">
									<label className="font-sans text-xs font-bold tracking-wider text-white/60">
										BRIDGE SCREEN VIBRATION FREQUENCY: {sysVibration}Hz
										<input
											type="range"
											min="0.5"
											max="4.0"
											step="0.1"
											value={sysVibration}
											onChange={(e) =>
												setSysVibration(parseFloat(e.target.value))
											}
											className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-accent-blue mt-2 block"
										/>
									</label>
									<span className="font-sans text-[10px] text-white/40">
										Higher frequencies test UI blur readability limits.
									</span>
								</div>

								<div className="flex flex-col gap-2">
									<span className="font-sans text-xs font-bold tracking-wider text-white/60 mb-2">
										MONITORED SUBSYSTEMS:
									</span>
									{[
										"Main Turbine Pressure",
										"Cooling Grid Loop B",
										"Thrust Induction Vanes",
									].map((mod, i) => (
										<button
											type="button"
											key={mod}
											onClick={() => setActiveSysModule(i)}
											className={`w-full text-left font-sans text-xs font-bold tracking-wider px-4 py-3 rounded-lg border transition-all duration-300 ${
												activeSysModule === i
													? "bg-accent-blue text-white border-accent-blue"
													: "bg-white/5 text-white/60 border-white/10 hover:bg-white/10"
											}`}
										>
											{mod}
										</button>
									))}
								</div>
							</div>

							<div className="lg:col-span-8 flex flex-col justify-between bg-[#0e1015] rounded-xl border border-white/10 p-8 min-h-[350px] relative overflow-hidden">
								{/* Grid matrix overlay for high-vibe simulation */}
								<div
									className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"
									style={{
										transform: `translate(${Math.sin(Date.now() / 10) * sysVibration}px, ${Math.cos(Date.now() / 10) * sysVibration}px)`,
									}}
								/>

								<div className="relative z-10 flex justify-between items-start border-b border-white/10 pb-4">
									<div>
										<span className="font-sans text-[10px] font-bold text-accent-blue">
											SYSTEM CRITICAL DETECTOR
										</span>
										<h4 className="font-heading text-lg font-bold text-white mt-1">
											{
												[
													"MAIN TURBINE PRESSURE",
													"COOLING GRID LOOP B",
													"THRUST INDUCTION VANES",
												][activeSysModule]
											}
										</h4>
									</div>
									<span className="font-sans text-[10px] text-white/40">
										GMT+02
									</span>
								</div>

								{/* Readout metric */}
								<div className="relative z-10 my-8 flex items-center justify-center flex-col">
									<div className="text-center font-heading text-6xl md:text-8xl font-black text-white tracking-tighter">
										{activeSysModule === 0
											? "184.2"
											: activeSysModule === 1
												? "42.8"
												: "99.1"}
										<span className="text-xl md:text-3xl text-white/50 ml-2 font-sans font-bold">
											{activeSysModule === 0
												? "kPa"
												: activeSysModule === 1
													? "°C"
													: "%"}
										</span>
									</div>
									<div className="flex items-center gap-2 mt-4 text-[10px] bg-green-500/10 text-green-400 border border-green-500/20 px-3 py-1 rounded-full">
										<CheckCircle2 className="size-3" />
										OPERATIONAL PARAMETERS NORMAL
									</div>
								</div>

								<div className="relative z-10 flex justify-between text-[10px] font-sans text-white/50 pt-4 border-t border-white/10">
									<span>SYSTEM NO: NS-04982</span>
									<span>BRIDGE CONTROLLER: V3.12</span>
								</div>
							</div>
						</div>
					)}

					{/* 2. ATLAS COFFEE INTERACTIVE DEMO */}
					{project.id === "atlas-coffee" && (
						<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white/90 text-[#2B2A27] rounded-2xl border border-[#2B2A27]/10 p-6 md:p-10 shadow-lg">
							<div className="lg:col-span-4 flex flex-col gap-6">
								<h3 className="font-heading text-lg font-bold uppercase border-b border-[#2B2A27]/10 pb-4">
									SENSORY PARALLEL MAP
								</h3>
								<div className="flex flex-col gap-4">
									<div className="flex flex-col gap-2">
										<label className="font-sans text-xs font-bold tracking-wider opacity-60">
											ACIDITY: {tasteAcidity}%
											<input
												type="range"
												min="20"
												max="100"
												value={tasteAcidity}
												onChange={(e) =>
													setTasteAcidity(parseInt(e.target.value, 10))
												}
												className="w-full h-1 bg-[#2B2A27]/10 appearance-none cursor-pointer accent-[#C86446] mt-2 block"
											/>
										</label>
									</div>
									<div className="flex flex-col gap-2">
										<label className="font-sans text-xs font-bold tracking-wider opacity-60">
											BODY/WEIGHT: {tasteBody}%
											<input
												type="range"
												min="20"
												max="100"
												value={tasteBody}
												onChange={(e) =>
													setTasteBody(parseInt(e.target.value, 10))
												}
												className="w-full h-1 bg-[#2B2A27]/10 appearance-none cursor-pointer accent-[#C86446] mt-2 block"
											/>
										</label>
									</div>
									<div className="flex flex-col gap-2">
										<label className="font-sans text-xs font-bold tracking-wider opacity-60">
											SWEETNESS: {tasteSweetness}%
											<input
												type="range"
												min="20"
												max="100"
												value={tasteSweetness}
												onChange={(e) =>
													setTasteSweetness(parseInt(e.target.value, 10))
												}
												className="w-full h-1 bg-[#2B2A27]/10 appearance-none cursor-pointer accent-[#C86446] mt-2 block"
											/>
										</label>
									</div>
								</div>

								<div className="flex flex-col gap-2 border-t border-[#2B2A27]/10 pt-4">
									<span className="font-sans text-xs font-bold tracking-wider opacity-60">
										ORIGIN:
									</span>
									<div className="grid grid-cols-2 gap-2">
										{["Ethiopia", "Colombia", "Sumatra", "Costa Rica"].map(
											(reg) => (
												<button
													type="button"
													key={reg}
													onClick={() => {
														setTasteRegion(reg);
														if (reg === "Ethiopia") {
															setTasteAcidity(85);
															setTasteBody(50);
															setTasteSweetness(80);
														} else if (reg === "Colombia") {
															setTasteAcidity(60);
															setTasteBody(70);
															setTasteSweetness(75);
														} else if (reg === "Sumatra") {
															setTasteAcidity(30);
															setTasteBody(95);
															setTasteSweetness(50);
														} else {
															setTasteAcidity(75);
															setTasteBody(60);
															setTasteSweetness(85);
														}
													}}
													className={`text-center font-sans text-xs font-bold px-3 py-2 rounded border transition-colors ${
														tasteRegion === reg
															? "bg-[#C86446] text-white border-[#C86446]"
															: "bg-black/5 text-[#2B2A27] border-transparent hover:bg-black/10"
													}`}
												>
													{reg.toUpperCase()}
												</button>
											),
										)}
									</div>
								</div>
							</div>

							<div className="lg:col-span-8 flex flex-col justify-between bg-[#FDFCFA] rounded-xl border border-[#2B2A27]/10 p-8 min-h-[350px] shadow-inner relative">
								{/* Fine lines sensory visualization chart */}
								<div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
									<div className="size-[200px] rounded-full border-[10px] border-[#2B2A27]" />
									<div className="absolute size-[100px] rounded-full border-4 border-[#2B2A27]" />
								</div>

								<div className="flex justify-between items-start border-b border-[#2B2A27]/10 pb-4 font-serif">
									<div>
										<span className="font-sans text-[10px] font-bold text-[#C86446] tracking-widest uppercase">
											SINGLE-ORIGIN MAP SERIES
										</span>
										<h4 className="font-heading text-2xl font-bold text-[#2B2A27] mt-1">
											{tasteRegion.toUpperCase()}
										</h4>
									</div>
									<span className="font-sans text-[10px] font-bold tracking-widest">
										LOT-2025B
									</span>
								</div>

								{/* Tasting tag map */}
								<div className="my-8 flex gap-8 items-center">
									{/* Custom tactile map block */}
									<div className="w-1/2 flex flex-col gap-4 font-sans">
										<div className="flex justify-between border-b border-black/5 pb-1 text-xs">
											<span>FLAVOR VELOCITY</span>
											<span className="font-bold">HIGH</span>
										</div>
										<div className="flex justify-between border-b border-black/5 pb-1 text-xs">
											<span>ROAST PROFILE</span>
											<span className="font-bold">LIGHT-MID</span>
										</div>
										<div className="flex justify-between border-b border-black/5 pb-1 text-xs">
											<span>ALTITUDE</span>
											<span className="font-bold">
												{tasteRegion === "Ethiopia"
													? "2,100m"
													: tasteRegion === "Colombia"
														? "1,850m"
														: "1,550m"}
											</span>
										</div>
									</div>

									{/* Visual Radar outline */}
									<div className="w-1/2 flex justify-center relative">
										<svg
											viewBox="0 0 100 100"
											className="size-32 text-[#2B2A27]"
										>
											<title>Sensory Map Visualizer</title>
											<polygon
												points="50,10 90,50 50,90 10,50"
												fill="none"
												stroke="currentColor"
												strokeWidth="0.5"
												strokeDasharray="2,2"
											/>
											{/* Render sensory shape based on sensory inputs */}
											<polygon
												points={`50,${50 - tasteAcidity * 0.4} ${50 + tasteBody * 0.4},50 50,${50 + tasteSweetness * 0.4} ${50 - tasteAcidity * 0.4},50`}
												fill="rgba(200, 100, 70, 0.25)"
												stroke="#C86446"
												strokeWidth="2.0"
											/>
										</svg>
									</div>
								</div>

								<div className="flex justify-between text-[10px] font-sans text-[#2B2A27]/50 pt-4 border-t border-[#2B2A27]/10">
									<span>LABEL VER: AL-8A</span>
									<span>EST. ROAST LAB {"//"} NEW YORK</span>
								</div>
							</div>
						</div>
					)}

					{/* 3. KINETIC LABS INTERACTIVE DEMO */}
					{project.id === "kinetic-labs" && (
						<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-black/70 border border-white/10 rounded-2xl p-6 md:p-10">
							<div className="lg:col-span-4 flex flex-col gap-6">
								<h3 className="font-heading text-lg font-bold uppercase border-b border-white/10 pb-4 flex items-center justify-between">
									<span>WORKBENCH SIM</span>
									<button
										type="button"
										onClick={() => setKineticPlay(!kineticPlay)}
										className="p-1 rounded bg-white/10 hover:bg-white/20 transition-colors"
										title={kineticPlay ? "Pause Simulation" : "Play Simulation"}
									>
										{kineticPlay ? (
											<Sliders className="size-4" />
										) : (
											<Play className="size-4" />
										)}
									</button>
								</h3>

								<div className="flex flex-col gap-4">
									<div className="flex flex-col gap-2">
										<div className="flex justify-between text-xs text-white/70">
											<span>SPRING STIFFNESS (k)</span>
											<span className="font-mono text-accent-blue font-bold">
												{springStiffness} N/m
											</span>
										</div>
										<input
											type="range"
											min="10"
											max="120"
											value={springStiffness}
											onChange={(e) =>
												setSpringStiffness(parseInt(e.target.value, 10))
											}
											className="w-full h-1 bg-white/10 appearance-none cursor-pointer accent-[#00FF87]"
										/>
									</div>

									<div className="flex flex-col gap-2">
										<div className="flex justify-between text-xs text-white/70">
											<span>DAMPING COEFFICIENT (c)</span>
											<span className="font-mono text-accent-blue font-bold">
												{springDamping} Ns/m
											</span>
										</div>
										<input
											type="range"
											min="5"
											max="80"
											value={springDamping}
											onChange={(e) =>
												setSpringDamping(parseInt(e.target.value, 10))
											}
											className="w-full h-1 bg-white/10 appearance-none cursor-pointer accent-[#00FF87]"
										/>
									</div>

									<div className="flex flex-col gap-2">
										<div className="flex justify-between text-xs text-white/70">
											<span>SUSPENDED MASS (m)</span>
											<span className="font-mono text-accent-blue font-bold">
												{(springMass / 10).toFixed(1)} kg
											</span>
										</div>
										<input
											type="range"
											min="2"
											max="50"
											value={springMass}
											onChange={(e) =>
												setSpringMass(parseInt(e.target.value, 10))
											}
											className="w-full h-1 bg-white/10 appearance-none cursor-pointer accent-[#00FF87]"
										/>
									</div>
								</div>

								<div className="flex gap-4 border-t border-white/10 pt-6">
									<button
										type="button"
										onClick={() => {
											setSpringStiffness(50);
											setSpringDamping(20);
											setSpringMass(10);
										}}
										className="w-full flex items-center justify-center gap-2 font-sans text-xs font-bold py-2 bg-white/5 hover:bg-white/10 rounded border border-white/10 transition-colors"
									>
										<RefreshCw className="size-3" /> RESET VALUES
									</button>
								</div>
							</div>

							<div className="lg:col-span-8 flex flex-col justify-between bg-black rounded-xl border border-white/15 p-6 min-h-[350px] relative overflow-hidden">
								<div className="flex justify-between items-start text-xs border-b border-white/10 pb-3">
									<span className="text-white/60 font-mono">
										/engine/spring_wave_solver.glsl
									</span>
									<span className="text-green-400 font-mono">● LIVE</span>
								</div>

								{/* Waveform graphic container */}
								<div className="my-4 flex-1 flex items-center justify-center">
									<canvas
										ref={canvasRef}
										width={500}
										height={200}
										className="w-full h-[180px] bg-black/40 rounded border border-white/5"
									/>
								</div>

								<div className="flex justify-between text-[9px] font-mono text-white/40 border-t border-white/5 pt-3">
									<span>SOLVER: RK4 (Runge-Kutta 4th Order)</span>
									<span>DT: 0.016s (60Hz Ticks)</span>
								</div>
							</div>
						</div>
					)}

					{/* 4. APEX FABRIC INTERACTIVE DEMO */}
					{project.id === "apex-fabric" && (
						<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white/95 text-[#1C1A22] border border-[#1C1A22]/15 rounded-2xl p-6 md:p-10 shadow-xl">
							<div className="lg:col-span-4 flex flex-col gap-6">
								<h3 className="font-heading text-lg font-bold uppercase border-b border-[#1C1A22]/10 pb-4">
									FABRIC RENDER MATRIX
								</h3>
								<div className="flex flex-col gap-2">
									<span className="font-sans text-xs font-bold opacity-60">
										SELECT TOKEN RENDER DEPTH:
									</span>
									<div className="flex flex-col gap-2 mt-2">
										{[
											{
												id: "wireframe",
												label: "WIREFRAME (Layout & Skeleton)",
											},
											{ id: "raw", label: "RAW CODE (Typography & Outlines)" },
											{
												id: "high-fidelity",
												label: "HIGH-FIDELITY (Finished Component)",
											},
										].map((t) => (
											<button
												type="button"
												key={t.id}
												onClick={() =>
													setFabricTheme(
														t.id as "wireframe" | "raw" | "high-fidelity",
													)
												}
												className={`w-full text-left font-sans text-xs font-bold px-4 py-3 rounded border transition-all ${
													fabricTheme === t.id
														? "bg-accent-blue text-white border-accent-blue"
														: "bg-black/5 text-[#1C1A22]/70 border-transparent hover:bg-black/10"
												}`}
											>
												{t.label}
											</button>
										))}
									</div>
								</div>

								<div className="flex flex-col gap-2 border-t border-[#1C1A22]/10 pt-4">
									<span className="font-sans text-xs font-bold opacity-60">
										CONTRAST CHECKER:
									</span>
									<button
										type="button"
										onClick={() => setFabricContrastPass(!fabricContrastPass)}
										className={`flex items-center justify-between font-sans text-xs font-bold px-4 py-3 rounded border transition-colors ${
											fabricContrastPass
												? "bg-green-100 text-green-800 border-green-200"
												: "bg-red-100 text-red-800 border-red-200"
										}`}
									>
										<span>WCAG AAA COMPLIANCE</span>
										<span className="font-mono">
											{fabricContrastPass ? "PASS (7.2:1)" : "FAIL (3.1:1)"}
										</span>
									</button>
								</div>
							</div>

							<div className="lg:col-span-8 flex flex-col justify-between bg-[#FDFCFF] rounded-xl border border-black/10 p-8 min-h-[350px] shadow-sm relative">
								<div className="flex justify-between items-start border-b border-black/5 pb-4">
									<div>
										<span className="font-sans text-[10px] font-bold text-accent-blue tracking-widest uppercase">
											COMPONENT TEST-ENVIRONMENT
										</span>
										<h4 className="font-heading text-lg font-bold text-black mt-1">
											PRODUCT CARD WIDGET
										</h4>
									</div>
									<span className="font-mono text-[10px] text-black/40">
										V4.0.0
									</span>
								</div>

								{/* Dynamic component rendering based on theme selection */}
								<div className="my-8 flex justify-center">
									{fabricTheme === "wireframe" && (
										<div className="w-[280px] border border-dashed border-[#1C1A22]/30 rounded-xl p-4 flex flex-col gap-4">
											<div className="w-full aspect-[16/10] bg-black/5 border border-dashed border-black/20 flex items-center justify-center text-[10px] font-mono text-black/40">
												[IMAGE CONTAINER]
											</div>
											<div className="h-4 w-2/3 bg-black/10 rounded" />
											<div className="h-3 w-1/2 bg-black/5 rounded" />
											<div className="h-8 w-full border border-dashed border-[#1C1A22]/20 rounded-md" />
										</div>
									)}

									{fabricTheme === "raw" && (
										<div className="w-[280px] border border-[#1C1A22] rounded-xl p-4 flex flex-col gap-4 font-mono text-[10px] text-black bg-white">
											<div className="w-full aspect-[16/10] bg-gray-100 border border-black flex flex-col justify-between p-2">
												<span>&lt;img src="path" /&gt;</span>
												<span>W: 248px</span>
											</div>
											<div className="flex flex-col gap-1">
												<span className="font-bold">
													&lt;h3 className="heading"&gt;APEX HOVER&lt;/h3&gt;
												</span>
												<span className="text-black/50">
													&lt;span className="muted"&gt;$124.00&lt;/span&gt;
												</span>
											</div>
											<div className="py-2 text-center border border-black uppercase font-bold bg-white">
												&lt;button&gt;ADD TO MATRIX&lt;/button&gt;
											</div>
										</div>
									)}

									{fabricTheme === "high-fidelity" && (
										<div className="w-[280px] bg-white border border-[#1C1A22]/10 rounded-2xl p-4 shadow-md flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
											<div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl bg-gray-50 border border-black/5">
												<img
													src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=300&q=80"
													alt="preview item"
													className="w-full h-full object-cover filter grayscale contrast-110"
												/>
												<span className="absolute top-2 left-2 text-[8px] font-bold bg-[#7B2CBF] text-white px-2 py-0.5 rounded-full uppercase tracking-wider">
													SYSTEM COMPONENT
												</span>
											</div>
											<div className="flex flex-col gap-1">
												<h4 className="font-heading text-sm font-bold text-black uppercase tracking-tight">
													FABRIC HOVER WIDGET
												</h4>
												<p className="font-sans text-xs text-[#1C1A22]/50">
													$124.00 USD
												</p>
											</div>

											{/* Button colors check compliant status */}
											<button
												type="button"
												className={`w-full py-2.5 rounded-xl font-sans text-xs font-bold uppercase tracking-wider text-center transition-all ${
													fabricContrastPass
														? "bg-[#7B2CBF] text-white hover:bg-[#6A1B9A]"
														: "bg-[#D8B4FE] text-[#7B2CBF] hover:bg-[#C084FC]"
												}`}
											>
												ADD TO MATRIX
											</button>
										</div>
									)}
								</div>

								<div className="flex justify-between text-[10px] font-sans text-black/50 pt-4 border-t border-black/10">
									<span>ENCLOSURE: DOUBLE-BEZEL</span>
									<span>ACCESSIBILITY LEVEL: AAA</span>
								</div>
							</div>
						</div>
					)}
				</div>
			</section>

			{/* METRIC REPORT AND PROOF BAR */}
			<section className="scroll-section py-24 md:py-36 px-6 md:px-24 max-w-6xl mx-auto">
				<div className="border-t border-current/10 pt-16 flex flex-col gap-12 md:gap-20">
					<div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
						<h2 className="font-heading text-2xl md:text-4xl font-extrabold uppercase max-w-sm tracking-tight leading-tight">
							MEASURED IMPACT & BENCHMARKS
						</h2>
						<p className="font-sans text-sm md:text-base leading-relaxed opacity-70 max-w-md">
							Every engagement is measured against rigorous engineering
							performance, cognitive speed, and brand differentiation standards.
						</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
						{project.metrics.map((metric) => (
							<div
								key={metric.label}
								className="border-t-2 border-accent-blue pt-8 flex flex-col gap-2"
							>
								<span className="font-heading text-5xl md:text-7xl font-black tracking-tighter text-accent-blue">
									{metric.value}
								</span>
								<span className="font-sans text-xs font-bold tracking-wider opacity-60 uppercase mt-2">
									{metric.label}
								</span>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* FOOTER CALL-TO-ACTION */}
			<section className="scroll-section border-t border-current/10 py-24 md:py-32 text-center flex flex-col items-center justify-center gap-8 bg-black/20">
				<h3 className="font-heading text-3xl md:text-5xl font-black uppercase tracking-tight">
					INTERESTED IN COLLABORATING?
				</h3>
				<p className="font-serif text-base md:text-lg italic opacity-60 max-w-md">
					We partner with teams that value intentional design, motion physics,
					and clean code.
				</p>
				<Link
					to="/"
					className="group inline-flex items-center gap-3 font-heading text-xs font-bold tracking-widest uppercase border border-current hover:bg-white hover:text-black hover:border-white rounded-full px-8 py-4 transition-all duration-300 mt-4 active:scale-98"
				>
					LET'S TALK
					<ChevronRight className="size-4 group-hover:translate-x-1 transition-transform" />
				</Link>
			</section>
		</div>
	);
}
