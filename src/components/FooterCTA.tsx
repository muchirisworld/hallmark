import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";

// WebGL shaders for high-contrast neon fluid background
const VERTEX_SHADER = `
  attribute vec2 position;
  varying vec2 v_uv;
  void main() {
    v_uv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 v_uv;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_drag;

  // Simplex 2D noise helper
  vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
  
  float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
             -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0) )
    + i.x + vec3(0.0, i1.x, 1.0) );
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
      dot(x12.zw,x12.zw)), 0.0);
    m = m*m ;
    m = m*m ;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 a0 = x - floor(x + 0.5);
    vec3 g = a0.xyx * vec3(m.x, x12.x, x12.z) + h * vec3(m.y, x12.y, x12.w);
    vec3 t = 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
    vec3 r = g * t;
    return 130.0 * dot(m, r);
  }

  void main() {
    vec2 st = gl_FragCoord.xy / u_resolution.xy;
    vec2 m_uv = u_mouse / u_resolution;
    
    float dist = distance(st, m_uv);
    
    // Multi-frequency noise streams
    float n1 = snoise(st * 1.5 + vec2(u_time * 0.04));
    float n2 = snoise(st * 4.0 - vec2(u_time * 0.08));
    float combined_noise = (n1 + 0.3 * n2);
    
    // Core glow base on mouse proximity + drag interaction
    float radius = 0.25 + u_drag * 0.2;
    float glow = smoothstep(radius, 0.0, dist) * (1.3 + u_drag * 1.8);
    
    // Inject noise turbulence
    glow += abs(combined_noise) * 0.18 * (1.0 - dist);
    
    // Colors
    vec3 base_color = vec3(0.05, 0.05, 0.07); // deep charcoal
    vec3 neon_blue = vec3(0.10, 0.29, 1.0);  // vibrant electric blue #1A4BFF
    
    vec3 final_color = mix(base_color, neon_blue, clamp(glow, 0.0, 1.0));
    gl_FragColor = vec4(final_color, 1.0);
  }
`;

export default function FooterCTA() {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const containerRef = useRef<HTMLDivElement>(null);
	const buttonAnchorRef = useRef<HTMLDivElement>(null);
	const buttonRef = useRef<HTMLButtonElement>(null);

	const [isHovered, setIsHovered] = useState(false);

	// States for mouse tracking and click-drag trigger
	const mouseRef = useRef({ x: 0, y: 0 });
	const dragRef = useRef(0); // 0 = default, 1 = drag

	// Spring physics variables
	const buttonPos = useRef({ x: 0, y: 0 });
	const buttonVel = useRef({ x: 0, y: 0 });

	useEffect(() => {
		// Mouse move & drag handlers
		const handleMouseMove = (e: MouseEvent) => {
			const canvas = canvasRef.current;
			if (!canvas) return;
			const rect = canvas.getBoundingClientRect();
			// WebGL coordinate space maps bottom-left as origin
			mouseRef.current = {
				x: e.clientX - rect.left,
				y: rect.height - (e.clientY - rect.top),
			};
		};

		const handleMouseDown = () => {
			gsap.to(dragRef, { current: 1.0, duration: 0.4, ease: "power2.out" });
		};

		const handleMouseUp = () => {
			gsap.to(dragRef, { current: 0.0, duration: 0.8, ease: "power2.out" });
		};

		window.addEventListener("mousemove", handleMouseMove);
		window.addEventListener("mousedown", handleMouseDown);
		window.addEventListener("mouseup", handleMouseUp);

		return () => {
			window.removeEventListener("mousemove", handleMouseMove);
			window.removeEventListener("mousedown", handleMouseDown);
			window.removeEventListener("mouseup", handleMouseUp);
		};
	}, []);

	// WebGL shader initialization
	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		const gl = canvas.getContext("webgl");
		if (!gl) return;

		const compileShader = (type: number, source: string) => {
			const shader = gl.createShader(type);
			if (!shader) return null;
			gl.shaderSource(shader, source);
			gl.compileShader(shader);
			if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
				gl.deleteShader(shader);
				return null;
			}
			return shader;
		};

		const vertexShader = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
		const fragmentShader = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
		if (!vertexShader || !fragmentShader) return;

		const program = gl.createProgram();
		if (!program) return;
		gl.attachShader(program, vertexShader);
		gl.attachShader(program, fragmentShader);
		gl.linkProgram(program);
		// biome-ignore lint/correctness/useHookAtTopLevel: WebGL native function
		gl.useProgram(program);

		// Quad geometry setup
		const buffer = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
		gl.bufferData(
			gl.ARRAY_BUFFER,
			new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
			gl.STATIC_DRAW,
		);

		const positionLoc = gl.getAttribLocation(program, "position");
		gl.enableVertexAttribArray(positionLoc);
		gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

		const resolutionLoc = gl.getUniformLocation(program, "u_resolution");
		const timeLoc = gl.getUniformLocation(program, "u_time");
		const mouseLoc = gl.getUniformLocation(program, "u_mouse");
		const dragLoc = gl.getUniformLocation(program, "u_drag");

		let animationId = 0;
		let time = 0;

		const render = () => {
			const displayWidth = canvas.clientWidth;
			const displayHeight = canvas.clientHeight;
			if (canvas.width !== displayWidth || canvas.height !== displayHeight) {
				canvas.width = displayWidth;
				canvas.height = displayHeight;
				gl.viewport(0, 0, canvas.width, canvas.height);
			}

			time += 0.05;
			gl.uniform2f(resolutionLoc, canvas.width, canvas.height);
			gl.uniform1f(timeLoc, time);
			gl.uniform2f(mouseLoc, mouseRef.current.x, mouseRef.current.y);
			gl.uniform1f(dragLoc, dragRef.current);

			gl.clearColor(0.05, 0.05, 0.07, 1);
			gl.clear(gl.COLOR_BUFFER_BIT);
			gl.drawArrays(gl.TRIANGLES, 0, 6);

			animationId = requestAnimationFrame(render);
		};

		render();

		return () => {
			cancelAnimationFrame(animationId);
			gl.deleteBuffer(buffer);
			gl.deleteProgram(program);
		};
	}, []);

	// Spring Physics loop for magnetic button snapping
	useEffect(() => {
		let animFrameId: number;

		const stiffness = 150;
		const damping = 15;
		const dt = 0.016; // 1 frame at 60fps

		const updatePhysics = () => {
			const button = buttonRef.current;
			const anchor = buttonAnchorRef.current;
			if (!button || !anchor) {
				animFrameId = requestAnimationFrame(updatePhysics);
				return;
			}

			// Calculate anchor center in page coordinates
			const anchorRect = anchor.getBoundingClientRect();
			// Note: mouseRef.current is relative to viewport top-left
			// Let's query actual mouse client coords: we can just track cursor globally!
			// To keep it simple, we can listen on the anchor mouse movement relative to button

			// Let's use a simpler, window-based tracker for the spring physics:
			// We will listen to mouse coordinates on window:
			const handleGlobalMouseMove = (e: MouseEvent) => {
				const dx = e.clientX - anchorRect.left - anchorRect.width / 2;
				const dy = e.clientY - anchorRect.top - anchorRect.height / 2;
				const dist = Math.sqrt(dx * dx + dy * dy);

				if (dist < 120) {
					// Snaps to cursor relative to the center of anchor
					targetPos.current = { x: dx, y: dy };
				} else {
					// Spring back to home
					targetPos.current = { x: 0, y: 0 };
				}
			};

			window.addEventListener("mousemove", handleGlobalMouseMove);

			return () => {
				window.removeEventListener("mousemove", handleGlobalMouseMove);
			};
		};

		const targetPos = { current: { x: 0, y: 0 } };
		const cleanup = updatePhysics();

		const loop = () => {
			// Spring calculations: F = -k * (x - target) - c * v
			const fx =
				-stiffness * (buttonPos.current.x - targetPos.current.x) -
				damping * buttonVel.current.x;
			const fy =
				-stiffness * (buttonPos.current.y - targetPos.current.y) -
				damping * buttonVel.current.y;

			// Acceleration (mass = 1)
			const ax = fx;
			const ay = fy;

			// Integrate
			buttonVel.current.x += ax * dt;
			buttonVel.current.y += ay * dt;
			buttonPos.current.x += buttonVel.current.x * dt;
			buttonPos.current.y += buttonVel.current.y * dt;

			// Apply transform via GSAP for high performance
			if (buttonRef.current) {
				gsap.set(buttonRef.current, {
					x: buttonPos.current.x,
					y: buttonPos.current.y,
				});
			}

			animFrameId = requestAnimationFrame(loop);
		};

		loop();

		return () => {
			cancelAnimationFrame(animFrameId);
			if (cleanup) cleanup();
		};
	}, []);

	return (
		<section
			ref={containerRef}
			className="relative w-full bg-primary-dark text-primary-light py-24 md:py-36 px-6 md:px-24 select-none overflow-hidden flex flex-col justify-between min-h-[90vh]"
		>
			{/* Interactive WebGL Canvas */}
			<canvas
				ref={canvasRef}
				className="absolute inset-0 w-full h-full block pointer-events-none"
			/>

			{/* Main Header Prompt */}
			<div className="relative z-10 flex flex-col justify-center items-center text-center mt-12 md:mt-24">
				<h2 className="font-heading text-6xl md:text-8xl lg:text-[7.5rem] font-bold uppercase tracking-tighter leading-none">
					TELL US WHAT
				</h2>
				<span className="font-serif text-3xl md:text-5xl lg:text-6xl italic lowercase text-accent-blue mt-4">
					you are building.
				</span>
			</div>

			{/* Magnetic CTA Target */}
			<div className="relative z-10 flex justify-center items-center my-16">
				<div
					ref={buttonAnchorRef}
					className="size-48 flex items-center justify-center border border-dashed border-primary-light/10 rounded-full"
				>
					<button
						ref={buttonRef}
						type="button"
						className="size-40 rounded-full bg-accent-blue text-primary-light hover:bg-accent-blue/90 font-heading text-xs font-bold uppercase tracking-widest select-none flex items-center justify-center transition-colors duration-300 shadow-2xl"
						onMouseEnter={() => setIsHovered(true)}
						onMouseLeave={() => setIsHovered(false)}
					>
						{isHovered ? "SAY HI" : "START A PROJECT"}
					</button>
				</div>
			</div>

			{/* Footer Grids */}
			<div className="relative z-10 w-full border-t border-primary-light/10 pt-8 mt-12 flex flex-col md:flex-row justify-between items-baseline gap-6 font-sans">
				{/* Left corner details */}
				<div className="flex flex-col gap-1 text-xs">
					<span className="font-bold tracking-wide text-primary-light">
						MERIDIAN STUDIO
					</span>
					<span className="text-text-muted-2 uppercase tracking-widest">
						40.7128° N, 74.0060° W {"//"} NEW YORK
					</span>
				</div>

				{/* Center details */}
				<div className="text-[10px] text-text-muted-2 uppercase tracking-widest text-left md:text-center">
					©2026 MERIDIAN · DESIGN THAT EARNS ITS PLACE
				</div>

				{/* External Portfolios */}
				<div className="flex gap-6 text-[10px] font-bold tracking-widest uppercase text-text-muted-2">
					<a
						href="https://instagram.com"
						target="_blank"
						rel="noopener noreferrer"
						className="hover:text-accent-blue transition-colors"
					>
						INSTAGRAM
					</a>
					<a
						href="https://behance.net"
						target="_blank"
						rel="noopener noreferrer"
						className="hover:text-accent-blue transition-colors"
					>
						BEHANCE
					</a>
					<a
						href="https://linkedin.com"
						target="_blank"
						rel="noopener noreferrer"
						className="hover:text-accent-blue transition-colors"
					>
						LINKEDIN
					</a>
				</div>
			</div>
		</section>
	);
}
