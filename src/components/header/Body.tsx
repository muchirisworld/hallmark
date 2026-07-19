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

/** Split into three horizontal rows for balanced distribution. */
function splitIntoRows(
	items: NavLink[],
): Array<Array<{ link: NavLink; index: number }>> {
	const withIndex = items.map((link, index) => ({ link, index }));
	if (items.length <= 3) {
		return withIndex.map((item) => [item]);
	}
	const r1 = Math.ceil(items.length / 3);
	const r2 = Math.ceil((items.length - r1) / 2);
	return [
		withIndex.slice(0, r1),
		withIndex.slice(r1, r1 + r2),
		withIndex.slice(r1 + r2),
	];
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
							<li
								key={title}
								className={`overflow-hidden transition-all duration-500 ease-out ${
									isBlurred
										? "blur-[4px] opacity-40 scale-95"
										: "blur-none opacity-100 scale-100"
								}`}
								onMouseOver={() => setSelectedLink({ isActive: true, index })}
								onMouseLeave={() => setSelectedLink({ isActive: false, index })}
								onFocus={() => setSelectedLink({ isActive: true, index })}
								onBlur={() => setSelectedLink({ isActive: false, index })}
							>
								<button
									type="button"
									onClick={() => onNavigate(href)}
									className="flex cursor-pointer border-0 bg-transparent py-1.5 px-0 font-heading text-[clamp(1.5rem,4.5vw,3.75rem)] font-extrabold uppercase leading-none tracking-tighter text-primary-dark transition-colors duration-300 hover:text-accent-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2 sm:text-[clamp(1.75rem,4vw,4.25rem)] md:text-[clamp(2rem,3.5vw,4.5rem)]"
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
