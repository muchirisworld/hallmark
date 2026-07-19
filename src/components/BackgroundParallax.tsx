import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface BackgroundParallaxProps {
	imageUrl: string;
	children?: React.ReactNode;
	className?: string;
}

export default function BackgroundParallax({
	imageUrl,
	children,
	className = "",
}: BackgroundParallaxProps) {
	const containerRef = useRef<HTMLDivElement>(null);

	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ["start end", "end start"],
	});

	// Translate vertical position of the background image from -12vh to 12vh
	const y = useTransform(scrollYProgress, [0, 1], ["-12vh", "12vh"]);

	return (
		<div
			ref={containerRef}
			className={`relative w-full overflow-hidden ${className}`}
			style={{
				clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
			}}
		>
			{/* Fixed background wrapper */}
			<div className="absolute inset-0 z-0 h-[120%] w-full">
				<motion.div
					style={{
						y,
						backgroundImage: `url(${imageUrl})`,
						backgroundSize: "cover",
						backgroundPosition: "center",
					}}
					className="absolute inset-0 h-[120vh] w-full filter grayscale opacity-25 brightness-[0.35]"
				/>
			</div>

			{/* Foreground Content */}
			<div className="relative z-10 w-full h-full">{children}</div>
		</div>
	);
}
