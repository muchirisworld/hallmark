import { createFileRoute, Link } from "@tanstack/react-router";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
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
		subtitle: "Web Platform, Lead Capture & Intake Automation",
		year: "2024",
		client: "Norr Systems AS",
		role: "Design & Engineering",
		services: [
			"Positioning & Messaging",
			"Website Design & Build",
			"Lead Capture System",
			"CRM Integration",
		],
		themeColor: "#7B2FFF",
		textColor: "text-primary-light",
		bgColor: "bg-obsidian",
		tag: "B2B SERVICE BUSINESS",
		heroImage:
			"https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
		overview:
			"Norr Systems is a B2B engineering consultancy with a strong reputation and a weak web presence. Inbound leads were inconsistent and the site failed to communicate their offer clearly to new visitors. We redesigned the positioning, rebuilt the site from the ground up, and wired in a structured intake system.",
		challenge:
			"Their previous site described what they do in technical jargon that only existing clients understood. New visitors had no way to self-qualify, and there was no structured path from interest to contact. Leads either bounced or went cold.",
		solution:
			"We rewrote their positioning from the ground up, restructured the site around the buyer journey, and built a multi-step intake form that qualifies leads before they reach the sales team. The CRM integration ensures every submission is logged, tagged, and followed up automatically.",
		metrics: [
			{ label: "Qualified Inbound Leads (Monthly)", value: "+3.4x" },
			{ label: "Avg. Lead Response Time", value: "< 4min" },
			{ label: "Unqualified Enquiries Filtered", value: "68%" },
		],
	},
	"atlas-coffee": {
		id: "atlas-coffee",
		title: "ATLAS COFFEE",
		subtitle: "Brand Positioning, Site Redesign & Acquisition Flow",
		year: "2025",
		client: "Atlas Roasters Co.",
		role: "Positioning & Web",
		services: [
			"Positioning & Messaging",
			"Website Design & Build",
			"Email Capture Flow",
			"Checkout Optimisation",
		],
		themeColor: "#A855F7",
		textColor: "text-primary-light",
		bgColor: "bg-deep-violet",
		tag: "DTC CONSUMER BRAND",
		heroImage:
			"https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=1200&q=80",
		overview:
			"Atlas Coffee sources exceptional single-origin beans but their online store was losing visitors at every step. The homepage was cluttered, the brand had no clear voice, and the checkout path was four clicks too long. We rebuilt the brand message, the site, and the conversion flow.",
		challenge:
			"The existing site tried to say too many things at once. There was no clear reason to buy, no urgency, and no email capture to retain visitors who weren't ready to purchase immediately. Cart abandonment was above 81%.",
		solution:
			"We simplified the homepage to a single proposition, introduced a tasting quiz that captures emails while personalising the product recommendation, and reduced the checkout to two steps. The brand voice was rewritten to feel confident and direct rather than generic.",
		metrics: [
			{ label: "Cart Abandonment Rate", value: "-31%" },
			{ label: "Email List Growth (90 days)", value: "+2,100" },
			{ label: "Average Order Value", value: "+22%" },
		],
	},
	"kinetic-labs": {
		id: "kinetic-labs",
		title: "KINETIC LABS",
		subtitle: "Product Site, Onboarding Flow & Trial Activation",
		year: "2025",
		client: "Kinetic Softworks",
		role: "Design, Engineering & Systems",
		services: [
			"Positioning & Messaging",
			"Website Design & Build",
			"Onboarding Flow",
			"Trial-to-Paid Automation",
		],
		themeColor: "#C4A8FF",
		textColor: "text-primary-light",
		bgColor: "bg-obsidian",
		tag: "B2B SOFTWARE PRODUCT",
		heroImage:
			"https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&w=1200&q=80",
		overview:
			"Kinetic Labs builds simulation software for structural engineers. Their product was technically exceptional but the marketing site failed to communicate its value to non-technical buyers — the people who sign the purchase orders. Trial signups were low and churn from the free tier was high.",
		challenge:
			"The site was written for engineers, but purchasing decisions were made by project managers and procurement leads who needed to understand business impact, not physics equations. The onboarding flow also had no guided path, causing most trial users to drop off before seeing value.",
		solution:
			"We restructured the site into two distinct paths — one for technical users, one for buyers — and rebuilt the onboarding sequence around a single 'aha moment' within the first session. Automated follow-ups re-engage trial users who stall before activating.",
		metrics: [
			{ label: "Trial-to-Paid Conversion Rate", value: "+58%" },
			{ label: "Onboarding Completion Rate", value: "74%" },
			{ label: "Demo Request Volume", value: "+2.9x" },
		],
	},
	"apex-fabric": {
		id: "apex-fabric",
		title: "APEX FABRIC",
		subtitle: "Operations Systems, Workflow Design & Process Automation",
		year: "2026",
		client: "Apex Enterprise Group",
		role: "Systems & Automation",
		services: [
			"Workflow Mapping",
			"Process Automation",
			"CRM Configuration",
			"Internal Tooling",
		],
		themeColor: "#7B2FFF",
		textColor: "text-primary-light",
		bgColor: "bg-deep-violet",
		tag: "OPERATIONS & AUTOMATION",
		heroImage:
			"https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
		overview:
			"Apex Group manages three separate service lines, each with its own team, client base, and delivery process. Work was tracked in spreadsheets, handoffs happened over email, and no one had a reliable view of pipeline status across the business. We mapped, designed, and automated their core operations.",
		challenge:
			"Manual handoffs between sales, delivery, and finance meant work was regularly duplicated or delayed. There was no single source of truth for client status, billing triggers were missed, and new team members took 3–4 weeks to become productive.",
		solution:
			"We mapped every operational touchpoint, eliminated redundant steps, and built a unified workflow across their CRM, project tracker, and billing system. Automated triggers now handle status updates, invoice generation, and team notifications without manual intervention.",
		metrics: [
			{ label: "Hours Saved Per Week (Operations)", value: "19hrs" },
			{ label: "New Team Onboarding Time", value: "-72%" },
			{ label: "Missed Billing Instances", value: "0" },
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
					Return home
				</Link>
			</div>
		);
	}

	return (
		<div
			ref={containerRef}
			className={`min-h-screen ${project.bgColor} ${project.textColor} transition-colors duration-500 overflow-x-hidden`}
		>
			{/* Project sub-bar — sits under the global site Header */}
			<div className="fixed top-[60px] md:top-[70px] left-0 right-0 z-40 flex items-center justify-between px-6 md:px-12 py-3 backdrop-blur-md border-b border-current/10 bg-black/10">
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
			</div>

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
							[ THE WORK ]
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
							01 / THE PROBLEM
						</span>
						<h3 className="font-heading text-2xl md:text-4xl font-bold uppercase mt-4 tracking-tight">
							Why their pipeline was broken.
						</h3>
						<p className="font-sans text-base leading-relaxed opacity-80 mt-6">
							{project.challenge}
						</p>
					</div>

					<div>
						<span className="font-sans text-xs tracking-widest opacity-40 uppercase">
							02 / THE BUILD
						</span>
						<h3 className="font-heading text-2xl md:text-4xl font-bold uppercase mt-4 tracking-tight">
							What we built and how it works.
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

							<div className="lg:col-span-8 flex flex-col justify-between bg-obsidian rounded-xl border border-white/10 p-8 min-h-[350px] relative overflow-hidden">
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
						<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-deep-surface text-primary-light rounded-2xl border border-white/10 p-6 md:p-10 shadow-lg">
							<div className="lg:col-span-4 flex flex-col gap-6">
								<h3 className="font-heading text-lg font-bold uppercase border-b border-white/10 pb-4">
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
												className="w-full h-1 bg-white/10 appearance-none cursor-pointer accent-bright-purple mt-2 block"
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
												className="w-full h-1 bg-white/10 appearance-none cursor-pointer accent-bright-purple mt-2 block"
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
												className="w-full h-1 bg-white/10 appearance-none cursor-pointer accent-bright-purple mt-2 block"
											/>
										</label>
									</div>
								</div>

								<div className="flex flex-col gap-2 border-t border-white/10 pt-4">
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
															? "bg-electric-purple text-white border-electric-purple"
															: "bg-white/5 text-primary-light/80 border-transparent hover:bg-white/10"
													}`}
												>
													{reg.toUpperCase()}
												</button>
											),
										)}
									</div>
								</div>
							</div>

							<div className="lg:col-span-8 flex flex-col justify-between bg-obsidian rounded-xl border border-white/10 p-8 min-h-[350px] shadow-inner relative">
								{/* Fine lines sensory visualization chart */}
								<div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
									<div className="size-[200px] rounded-full border-[10px] border-white" />
									<div className="absolute size-[100px] rounded-full border-4 border-white" />
								</div>

								<div className="flex justify-between items-start border-b border-white/10 pb-4 font-serif">
									<div>
										<span className="font-sans text-[10px] font-bold text-soft-lavender tracking-widest uppercase">
											SINGLE-ORIGIN MAP SERIES
										</span>
										<h4 className="font-heading text-2xl font-bold text-primary-light mt-1">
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
										<div className="flex justify-between border-b border-white/5 pb-1 text-xs">
											<span>FLAVOR VELOCITY</span>
											<span className="font-bold">HIGH</span>
										</div>
										<div className="flex justify-between border-b border-white/5 pb-1 text-xs">
											<span>ROAST PROFILE</span>
											<span className="font-bold">LIGHT-MID</span>
										</div>
										<div className="flex justify-between border-b border-white/5 pb-1 text-xs">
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
											className="size-32 text-primary-light"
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
												fill="rgba(168, 85, 247, 0.25)"
												stroke="#A855F7"
												strokeWidth="2.0"
											/>
										</svg>
									</div>
								</div>

								<div className="flex justify-between text-[10px] font-sans text-primary-light/50 pt-4 border-t border-white/10">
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
											className="w-full h-1 bg-white/10 appearance-none cursor-pointer accent-electric-purple"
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
											className="w-full h-1 bg-white/10 appearance-none cursor-pointer accent-electric-purple"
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
											className="w-full h-1 bg-white/10 appearance-none cursor-pointer accent-electric-purple"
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
						<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-deep-surface text-primary-light border border-white/10 rounded-2xl p-6 md:p-10 shadow-xl">
							<div className="lg:col-span-4 flex flex-col gap-6">
								<h3 className="font-heading text-lg font-bold uppercase border-b border-white/10 pb-4">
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
														? "bg-electric-purple text-white border-electric-purple"
														: "bg-white/5 text-primary-light/70 border-transparent hover:bg-white/10"
												}`}
											>
												{t.label}
											</button>
										))}
									</div>
								</div>

								<div className="flex flex-col gap-2 border-t border-white/10 pt-4">
									<span className="font-sans text-xs font-bold opacity-60">
										CONTRAST CHECKER:
									</span>
									<button
										type="button"
										onClick={() => setFabricContrastPass(!fabricContrastPass)}
										className={`flex items-center justify-between font-sans text-xs font-bold px-4 py-3 rounded border transition-colors ${
											fabricContrastPass
												? "bg-green-500/20 text-green-300 border-green-500/30"
												: "bg-red-500/20 text-red-300 border-red-500/30"
										}`}
									>
										<span>WCAG AAA COMPLIANCE</span>
										<span className="font-mono">
											{fabricContrastPass ? "PASS (7.2:1)" : "FAIL (3.1:1)"}
										</span>
									</button>
								</div>
							</div>

							<div className="lg:col-span-8 flex flex-col justify-between bg-obsidian rounded-xl border border-white/10 p-8 min-h-[350px] shadow-sm relative">
								<div className="flex justify-between items-start border-b border-white/10 pb-4">
									<div>
										<span className="font-sans text-[10px] font-bold text-soft-lavender tracking-widest uppercase">
											COMPONENT TEST-ENVIRONMENT
										</span>
										<h4 className="font-heading text-lg font-bold text-primary-light mt-1">
											PRODUCT CARD WIDGET
										</h4>
									</div>
									<span className="font-mono text-[10px] text-primary-light/40">
										V4.0.0
									</span>
								</div>

								{/* Dynamic component rendering based on theme selection */}
								<div className="my-8 flex justify-center">
									{fabricTheme === "wireframe" && (
										<div className="w-[280px] border border-dashed border-white/30 rounded-xl p-4 flex flex-col gap-4">
											<div className="w-full aspect-[16/10] bg-white/5 border border-dashed border-white/20 flex items-center justify-center text-[10px] font-mono text-primary-light/40">
												[IMAGE CONTAINER]
											</div>
											<div className="h-4 w-2/3 bg-white/10 rounded" />
											<div className="h-3 w-1/2 bg-white/5 rounded" />
											<div className="h-8 w-full border border-dashed border-white/20 rounded-md" />
										</div>
									)}

									{fabricTheme === "raw" && (
										<div className="w-[280px] border border-white/20 rounded-xl p-4 flex flex-col gap-4 font-mono text-[10px] text-primary-light bg-deep-surface">
											<div className="w-full aspect-[16/10] bg-obsidian border border-white/20 flex flex-col justify-between p-2">
												<span>&lt;img src="path" /&gt;</span>
												<span>W: 248px</span>
											</div>
											<div className="flex flex-col gap-1">
												<span className="font-bold text-electric-purple">
													&lt;h3 className="heading"&gt;APEX HOVER&lt;/h3&gt;
												</span>
												<span className="text-soft-lavender">
													&lt;span className="muted"&gt;$124.00&lt;/span&gt;
												</span>
											</div>
											<div className="py-2 text-center border border-white/20 uppercase font-bold bg-electric-purple text-white">
												&lt;button&gt;ADD TO MATRIX&lt;/button&gt;
											</div>
										</div>
									)}

									{fabricTheme === "high-fidelity" && (
										<div className="w-[280px] bg-deep-surface border border-white/10 rounded-2xl p-4 shadow-md flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
											<div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl bg-obsidian border border-white/10">
												<img
													src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=300&q=80"
													alt="preview item"
													className="w-full h-full object-cover filter grayscale contrast-110"
												/>
												<span className="absolute top-2 left-2 text-[8px] font-bold bg-electric-purple text-white px-2 py-0.5 rounded-full uppercase tracking-wider">
													SYSTEM COMPONENT
												</span>
											</div>
											<div className="flex flex-col gap-1">
												<h4 className="font-heading text-sm font-bold text-primary-light uppercase tracking-tight">
													FABRIC HOVER WIDGET
												</h4>
												<p className="font-sans text-xs text-soft-lavender">
													$124.00 USD
												</p>
											</div>

											{/* Button colors check compliant status */}
											<button
												type="button"
												className={`w-full py-2.5 rounded-xl font-sans text-xs font-bold uppercase tracking-wider text-center transition-all ${
													fabricContrastPass
														? "bg-electric-purple text-white hover:bg-bright-purple"
														: "bg-bright-purple text-white hover:bg-electric-purple"
												}`}
											>
												ADD TO MATRIX
											</button>
										</div>
									)}
								</div>

								<div className="flex justify-between text-[10px] font-sans text-primary-light/50 pt-4 border-t border-white/10">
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
							MEASURED RESULTS
						</h2>
						<p className="font-sans text-sm md:text-base leading-relaxed opacity-70 max-w-md">
							Every engagement is measured against the outcomes that matter:
							leads, pipeline velocity, and time recovered.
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
					WANT RESULTS LIKE THIS?
				</h3>
				<p className="font-serif text-base md:text-lg italic opacity-60 max-w-md">
					We work with consultants, agencies, and service businesses who need a
					site that actually earns its place.
				</p>
				<Link
					to="/"
					className="group inline-flex items-center gap-3 font-heading text-xs font-bold tracking-widest uppercase border border-current hover:bg-white hover:text-black hover:border-white rounded-full px-8 py-4 transition-all duration-300 mt-4 active:scale-98"
				>
					BOOK A CALL
					<ChevronRight className="size-4 group-hover:translate-x-1 transition-transform" />
				</Link>
			</section>
		</div>
	);
}
