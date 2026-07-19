import {
	animate,
	motion,
	transform,
	useMotionValue,
	useSpring,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
	const cursorRef = useRef<HTMLDivElement>(null);
	const [hoveredElement, setHoveredElement] = useState<HTMLElement | null>(
		null,
	);
	const [cursorType, setCursorType] = useState<"default" | "magnetic" | "mask">(
		"default",
	);

	const cursorSize =
		cursorType === "mask" ? 80 : cursorType === "magnetic" ? 50 : 16;

	const mouse = {
		x: useMotionValue(0),
		y: useMotionValue(0),
	};

	const scale = {
		x: useMotionValue(1),
		y: useMotionValue(1),
	};

	const smoothOptions = { damping: 20, stiffness: 300, mass: 0.5 };
	const smoothMouse = {
		x: useSpring(mouse.x, smoothOptions),
		y: useSpring(mouse.y, smoothOptions),
	};

	const rotate = (distance: { x: number; y: number }) => {
		const angle = Math.atan2(distance.y, distance.x);
		if (cursorRef.current) {
			animate(cursorRef.current, { rotate: `${angle}rad` }, { duration: 0 });
		}
	};

	// biome-ignore lint/correctness/useExhaustiveDependencies: animation values are mutated directly
	useEffect(() => {
		// Hide default cursor
		document.documentElement.classList.add("cursor-enabled");

		const handleMouseMove = (e: MouseEvent) => {
			const { clientX, clientY } = e;

			if (hoveredElement && cursorType === "magnetic") {
				const { left, top, height, width } =
					hoveredElement.getBoundingClientRect();
				const center = { x: left + width / 2, y: top + height / 2 };
				const distance = { x: clientX - center.x, y: clientY - center.y };

				// Magnetism: snap close to center but attract slightly towards actual mouse
				mouse.x.set(center.x - cursorSize / 2 + distance.x * 0.15);
				mouse.y.set(center.y - cursorSize / 2 + distance.y * 0.15);

				// Rotate and scale/stretch based on distance
				rotate(distance);
				const absDistance = Math.max(
					Math.abs(distance.x),
					Math.abs(distance.y),
				);
				const newScaleX = transform(absDistance, [0, height / 2], [1, 1.3]);
				const newScaleY = transform(absDistance, [0, width / 2], [1, 0.7]);
				scale.x.set(newScaleX);
				scale.y.set(newScaleY);
			} else {
				// Default positioning (centered around mouse)
				mouse.x.set(clientX - cursorSize / 2);
				mouse.y.set(clientY - cursorSize / 2);

				if (cursorRef.current) {
					animate(
						cursorRef.current,
						{ rotate: "0rad", scaleX: 1, scaleY: 1 },
						{ duration: 0.1 },
					);
				}
				scale.x.set(1);
				scale.y.set(1);
			}
		};

		const handleMouseOver = (e: MouseEvent) => {
			const target = e.target as HTMLElement;
			// Find nearest anchor, button or element with data-cursor / data-magnetic
			const interactive = target.closest(
				"a, button, [data-magnetic], [data-cursor]",
			) as HTMLElement;

			if (interactive) {
				setHoveredElement(interactive);
				if (
					interactive.getAttribute("data-cursor") === "mask" ||
					interactive.closest("#services")
				) {
					setCursorType("mask");
				} else {
					setCursorType("magnetic");
				}
			} else {
				setHoveredElement(null);
				setCursorType("default");
			}
		};

		window.addEventListener("mousemove", handleMouseMove);
		window.addEventListener("mouseover", handleMouseOver);

		return () => {
			document.documentElement.classList.remove("cursor-enabled");
			window.removeEventListener("mousemove", handleMouseMove);
			window.removeEventListener("mouseover", handleMouseOver);
		};
	}, [hoveredElement, cursorType, cursorSize]);

	const transformTemplate = ({
		rotate: rot,
		scaleX,
		scaleY,
	}: {
		rotate: string;
		scaleX: number;
		scaleY: number;
	}) => {
		return `rotate(${rot}) scaleX(${scaleX}) scaleY(${scaleY})`;
	};

	return (
		<motion.div
			ref={cursorRef}
			style={{
				left: smoothMouse.x,
				top: smoothMouse.y,
				scaleX: scale.x,
				scaleY: scale.y,
			}}
			transformTemplate={transformTemplate}
			animate={{
				width: cursorSize,
				height: cursorSize,
			}}
			className={`fixed rounded-full pointer-events-none z-50 flex items-center justify-center ${
				cursorType === "mask"
					? "bg-accent-blue border-accent-blue mix-blend-difference scale-110"
					: cursorType === "magnetic"
						? "bg-primary-light/10 border-accent-blue scale-100"
						: "bg-accent-blue border-accent-blue"
			}`}
		>
			{cursorType === "mask" && (
				<span className="font-heading text-[8px] font-bold tracking-widest text-primary-light uppercase animate-fade-in">
					View
				</span>
			)}
		</motion.div>
	);
}
