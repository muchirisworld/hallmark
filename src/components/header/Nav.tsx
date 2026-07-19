import { motion } from "framer-motion";
import { useState } from "react";
import { height } from "./anim";
import type { SelectedLink } from "./Body";
import Body from "./Body";
import Footer from "./Footer";
import { links } from "./links";
import NavImage from "./NavImage";

interface NavProps {
	onNavigate: (href: string) => void;
}

export default function Nav({ onNavigate }: NavProps) {
	const [selectedLink, setSelectedLink] = useState<SelectedLink>({
		isActive: false,
		index: 0,
	});

	return (
		<motion.div
			variants={height}
			initial="initial"
			animate="enter"
			exit="exit"
			className="nav-drawer h-[55vh] min-h-[480px] md:min-h-[520px] w-full overflow-y-auto no-scrollbar bg-primary-light"
		>
			<div className="mx-auto flex h-full w-full max-w-[1400px] flex-col justify-between gap-6 px-6 pb-6 pt-20 md:px-12 md:pb-8 md:pt-24 lg:flex-row lg:items-stretch lg:gap-16">
				<div className="flex h-full min-w-0 flex-1 flex-col justify-between">
					<Body
						selectedLink={selectedLink}
						setSelectedLink={setSelectedLink}
						onNavigate={onNavigate}
					/>
					<Footer />
				</div>
				<NavImage
					src={links[selectedLink.index]?.src ?? links[0].src}
					isActive={selectedLink.isActive}
				/>
			</div>
		</motion.div>
	);
}
