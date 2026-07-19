import { motion } from "framer-motion";
import { opacity } from "./anim";
import { links } from "./links";

interface NavImageProps {
	src: string;
	isActive: boolean;
}

export default function NavImage({ src, isActive }: NavImageProps) {
	return (
		<motion.div
			variants={opacity}
			initial="initial"
			animate={isActive ? "open" : "closed"}
			className="pointer-events-none relative hidden h-[280px] w-[220px] shrink-0 overflow-hidden bg-primary-dark/5 lg:block xl:h-[320px] xl:w-[260px] lg:self-end lg:mb-4"
		>
			{links.map((link) => (
				<img
					key={link.src}
					src={link.src}
					alt=""
					aria-hidden
					className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
						src === link.src ? "opacity-100 scale-100" : "opacity-0 scale-110"
					}`}
				/>
			))}
		</motion.div>
	);
}
