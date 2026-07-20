import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { background, closeLabel, menuLabel } from "./anim";
import Nav from "./Nav";

export default function Header() {
	const [isActive, setIsActive] = useState(false);
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const navigate = useNavigate();

	// Close the drawer whenever the route changes.
	// biome-ignore lint/correctness/useExhaustiveDependencies: pathname is the intentional trigger
	useEffect(() => {
		setIsActive(false);
	}, [pathname]);

	// Lock body scroll while the menu is open; Escape closes it.
	useEffect(() => {
		if (!isActive) return;
		const previous = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setIsActive(false);
		};
		window.addEventListener("keydown", onKeyDown);

		return () => {
			document.body.style.overflow = previous;
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [isActive]);

	const handleNavigate = (href: string) => {
		setIsActive(false);

		if (href.startsWith("#")) {
			const hash = href.slice(1);
			if (pathname !== "/") {
				void navigate({ to: "/", hash });
				return;
			}

			// Prefer Lenis smooth scroll when available on the home page.
			const lenis = (
				window as unknown as {
					lenis?: { scrollTo: (target: string) => void };
				}
			).lenis;
			if (lenis) {
				lenis.scrollTo(href);
			} else {
				document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
			}
			return;
		}

		void navigate({ to: href });
	};

	return (
		<header
			className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
				!isActive ? "mix-blend-difference" : ""
			}`}
		>
			{/* Dim overlay — grows with the drawer */}
			<motion.div
				variants={background}
				initial="initial"
				animate={isActive ? "open" : "closed"}
				className={`absolute top-full left-0 w-full bg-black/40 backdrop-blur-sm cursor-pointer ${
					isActive ? "pointer-events-auto" : "pointer-events-none"
				}`}
				onClick={() => setIsActive(false)}
				aria-hidden
			/>

			{/* Persistent toggle bar */}
			<div
				className={`relative z-10 flex h-[60px] items-center justify-center px-5 transition-colors duration-500 md:h-[70px] md:px-10 ${
					isActive
						? "bg-primary-light text-primary-dark"
						: "bg-transparent text-white"
				}`}
			>
				{/* Logo — absolute left */}
				<div className="absolute top-0 left-5 flex h-full items-center md:left-10">
					<Link
						to="/"
						onClick={() => setIsActive(false)}
						className="pointer-events-auto flex items-center gap-2.5 font-heading text-xs md:text-sm font-bold tracking-[0.2em] uppercase transition-colors duration-300 hover:text-accent-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
					>
						<svg
							viewBox="0 0 100 100"
							className="size-4 text-current"
							fill="none"
							stroke="currentColor"
							strokeWidth="2.5"
							aria-hidden
						>
							<title>The Company</title>
							<path d="M 42,20 A 30,30 0 0,0 42,80" />
							<path d="M 58,20 A 30,30 0 0,1 58,80" />
							<line x1="50" y1="12" x2="50" y2="88" strokeDasharray="3,3" />
						</svg>
						<span>The Company</span>
					</Link>
				</div>

				{/* Centered menu trigger */}
				<button
					type="button"
					onClick={() => setIsActive((prev) => !prev)}
					className="relative flex cursor-pointer items-center gap-2 md:gap-3 border-0 bg-transparent p-2 font-heading text-xs md:text-sm font-bold tracking-[0.2em] uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
					aria-expanded={isActive}
					aria-controls="site-nav-drawer"
					aria-label={isActive ? "Close menu" : "Open menu"}
				>
					<div
						className={`burger ${isActive ? "burger-active" : ""}`}
						aria-hidden
					/>
					<div className="relative flex h-[1.2em] overflow-hidden items-center min-w-[50px] md:min-w-[60px]">
						<motion.p
							variants={menuLabel}
							initial="open"
							animate={!isActive ? "open" : "closed"}
							className="m-0 absolute left-0"
						>
							Menu
						</motion.p>
						<motion.p
							variants={closeLabel}
							initial="closed"
							animate={isActive ? "open" : "closed"}
							className="m-0 absolute left-0"
						>
							Close
						</motion.p>
					</div>
				</button>

				{/* Secondary link — absolute right, hidden on small screens */}
				<div className="absolute top-0 right-5 hidden h-full items-center gap-[30px] md:right-10 md:flex">
					<button
						type="button"
						onClick={() => handleNavigate("#contact")}
						className="cursor-pointer border-0 bg-transparent p-0 font-heading text-xs md:text-sm font-bold tracking-[0.2em] uppercase transition-colors duration-300 hover:text-accent-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
					>
						Contact
					</button>
				</div>
			</div>

			{/* Slide-down drawer */}
			<div className="relative overflow-hidden" id="site-nav-drawer">
				<AnimatePresence mode="wait">
					{isActive && <Nav onNavigate={handleNavigate} />}
				</AnimatePresence>
			</div>
		</header>
	);
}
