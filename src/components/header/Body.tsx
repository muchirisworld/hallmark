import { motion } from "framer-motion";
import { translate } from "./anim";
import type { NavLink } from "./links";
import { links } from "./links";

export interface SelectedLink {
	isActive: boolean;
	index: number;
}

interface BodyProps {
	links?: NavLink[];
	selectedLink: SelectedLink;
	setSelectedLink: (value: SelectedLink) => void;
	onNavigate: (href: string) => void;
}

function getChars(word: string) {
	return word.split("").map((char, i) => {
		const key = `${char}-${i}`;
		return (
			<motion.span
				key={key}
				custom={[i * 0.02, (word.length - i) * 0.025]}
				variants={translate}
				initial="initial"
				animate="enter"
				exit="exit"
				className="inline-block"
			>
				{char === " " ? "\u00A0" : char}
			</motion.span>
		);
	});
}

/** Split into two horizontal rows — first row takes the ceiling half (e.g. 3+2 for 5 links). */
function splitIntoRows(items: NavLink[]): Array<Array<{ link: NavLink; index: number }>> {
	const firstRowCount = Math.ceil(items.length / 2);
	const withIndex = items.map((link, index) => ({ link, index }));
	return [withIndex.slice(0, firstRowCount), withIndex.slice(firstRowCount)];
}

export default function Body({
	links: linkItems = links,
	selectedLink,
	setSelectedLink,
	onNavigate,
}: BodyProps) {
	const rows = splitIntoRows(linkItems);

	return (
		<nav
			aria-label="Primary"
			className="mt-2 flex w-full max-w-full min-w-0 flex-col items-end gap-y-1 sm:mt-4 sm:gap-y-2 md:mt-6 md:gap-y-3"
		>
			{rows.map((row, rowIndex) => (
				<ul
					// biome-ignore lint/suspicious/noArrayIndexKey: stable two-row layout, order is fixed
					key={`nav-row-${rowIndex}`}
					className="m-0 flex w-full list-none flex-row flex-wrap items-baseline justify-end gap-x-4 gap-y-1 p-0 sm:gap-x-6 md:gap-x-8 lg:flex-nowrap lg:gap-x-10 xl:gap-x-12"
				>
					{row.map(({ link, index }) => {
						const { title, href } = link;
						const isBlurred =
							selectedLink.isActive && selectedLink.index !== index;

						return (
							// biome-ignore lint/a11y/noStaticElementInteractions: hover tracking for sibling blur + image preview
							<li
								key={title}
								className={`overflow-hidden transition-all duration-500 ease-out ${
									isBlurred
										? "blur-[4px] opacity-40 scale-95"
										: "blur-none opacity-100 scale-100"
								}`}
								onMouseOver={() => setSelectedLink({ isActive: true, index })}
								onMouseLeave={() =>
									setSelectedLink({ isActive: false, index })
								}
								onFocus={() => setSelectedLink({ isActive: true, index })}
								onBlur={() => setSelectedLink({ isActive: false, index })}
							>
								<button
									type="button"
									onClick={() => onNavigate(href)}
									className="flex cursor-pointer overflow-hidden border-0 bg-transparent p-0 font-heading text-[clamp(1.5rem,4.5vw,3.75rem)] font-extrabold uppercase leading-[0.9] tracking-tighter text-primary-dark transition-colors duration-300 hover:text-accent-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2 sm:text-[clamp(1.75rem,4vw,4.25rem)] md:text-[clamp(2rem,3.5vw,4.5rem)]"
								>
									{getChars(title)}
								</button>
							</li>
						);
					})}
				</ul>
			))}
		</nav>
	);
}
