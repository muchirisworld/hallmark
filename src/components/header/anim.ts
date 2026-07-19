import type { Transition, Variants } from "framer-motion";

/** Shared cubic-bezier used across the nav drawer and chrome. */
export const navEase: Transition["ease"] = [0.76, 0, 0.24, 1];

export const navEaseOut: Transition["ease"] = [0.16, 1, 0.3, 1];

export const transition: Transition = {
	duration: 0.8,
	ease: navEase,
};

/** Menu / Close label crossfade. */
export const opacity: Variants = {
	initial: {
		opacity: 0,
	},
	open: {
		opacity: 1,
		transition: { duration: 0.35 },
	},
	closed: {
		opacity: 0,
		transition: { duration: 0.35 },
	},
};

/** Menu label vertical slide-fade transition. */
export const menuLabel: Variants = {
	initial: {
		y: 0,
		opacity: 1,
	},
	open: {
		y: 0,
		opacity: 1,
		transition: { duration: 0.35, ease: navEase },
	},
	closed: {
		y: "-100%",
		opacity: 0,
		transition: { duration: 0.35, ease: navEase },
	},
};

/** Close label vertical slide-fade transition. */
export const closeLabel: Variants = {
	initial: {
		y: "100%",
		opacity: 0,
	},
	open: {
		y: 0,
		opacity: 1,
		transition: { duration: 0.35, ease: navEase },
	},
	closed: {
		y: "100%",
		opacity: 0,
		transition: { duration: 0.35, ease: navEase },
	},
};

/** Full-viewport dim overlay behind the drawer. */
export const background: Variants = {
	initial: {
		height: 0,
		opacity: 0,
	},
	open: {
		height: "100vh",
		opacity: 1,
		transition: {
			height: { duration: 0.8, ease: navEaseOut },
			opacity: { duration: 0.5, ease: "easeOut" },
		},
	},
	closed: {
		height: 0,
		opacity: 0,
		transition: {
			height: { duration: 0.8, ease: navEaseOut },
			opacity: { duration: 0.5, ease: "easeIn" },
		},
	},
};

/** Slide-down drawer height (partial viewport height). */

export const height: Variants = {
	initial: {
		height: 0,
		opacity: 0,
	},
	enter: {
		height: "55vh",
		opacity: 1,
		transition: {
			duration: 0.8,
			ease: navEaseOut,
		},
	},
	exit: {
		height: 0,
		opacity: 0,
		transition: {
			duration: 0.8,
			ease: navEaseOut,
		},
	},
};

/**
 * Character wave — custom is [enterDelay, exitDelay].
 * Exit is reversed so the last letter leaves first.
 */
export const translate: Variants = {
	initial: {
		y: "100%",
		opacity: 0,
	},
	enter: (i: [number, number]) => ({
		y: "0%",
		opacity: 1,
		transition: { duration: 1, ease: navEase, delay: i[0] },
	}),
	exit: (i: [number, number]) => ({
		y: "100%",
		opacity: 0,
		transition: { duration: 0.7, ease: navEase, delay: i[1] },
	}),
};

/** Non-hovered links gently blur when another link is focused. */
export const blur: Variants = {
	initial: {
		filter: "blur(0px)",
		opacity: 1,
	},
	open: {
		filter: "blur(4px)",
		opacity: 0.5,
		transition: { duration: 0.3 },
	},
	closed: {
		filter: "blur(0px)",
		opacity: 1,
		transition: { duration: 0.3 },
	},
};
