import { motion } from "framer-motion";
import { translate } from "./anim";
import { footerLinks } from "./links";

export default function Footer() {
	return (
		<ul className="w-full mt-6 flex flex-row flex-wrap items-center justify-between gap-4 border-t border-primary-dark/10 pt-6 pb-2">
			{footerLinks.map((link, index) => (
				<li key={link.title} className="overflow-hidden">
					<motion.a
						href={link.href}
						target={link.external ? "_blank" : undefined}
						rel={link.external ? "noreferrer" : undefined}
						custom={[0.8 + index * 0.05, 0.05 * index]}
						variants={translate}
						initial="initial"
						animate="enter"
						exit="exit"
						className="inline-block font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-primary-dark/70 transition-colors duration-300 hover:text-accent-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
					>
						{link.title}
					</motion.a>
				</li>
			))}
			<li className="overflow-hidden">
				<motion.span
					custom={[0.8 + footerLinks.length * 0.05, 0.02]}
					variants={translate}
					initial="initial"
					animate="enter"
					exit="exit"
					className="inline-block font-sans text-[10px] uppercase tracking-[0.2em] text-primary-dark/40"
				>
					{"DESIGN & ENGINEERING STUDIO"}
				</motion.span>
			</li>
		</ul>
	);
}
