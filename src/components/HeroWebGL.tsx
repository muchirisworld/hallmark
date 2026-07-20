import { gsap } from "gsap";
import { useEffect, useRef } from "react";

// WebGL shaders for low-poly/fragmented fluid noise mesh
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
  uniform float u_scroll;
  uniform vec2 u_mouse;

  // Description : Array and textureless GLSL 2D simplex noise.
  //      Author : Ian McEwan, Ashima Arts.
  //  Maintainer : stegu
  //     Lastmod : 20110822 (ijm)
  //     License : Copyright (C) 2011 Ashima Arts. All rights reserved.
  //               Distributed under the MIT License. See LICENSE file.
  //               https://github.com/ashima/webgl-noise
  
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
    // Screen coordinates
    vec2 st = gl_FragCoord.xy / u_resolution.xy;
    
    // Scale coordinates for simplex noise
    vec2 noise_uv = st * 3.0;
    
    // Apply scroll reaction
    noise_uv.y += u_scroll * 0.4;
    // Apply mouse reaction
    noise_uv += u_mouse * 0.15;
    
    // Compute layered noise
    float n1 = snoise(noise_uv + vec2(u_time * 0.02, u_time * 0.03));
    float n2 = snoise(noise_uv * 2.0 - vec2(u_time * 0.015, -u_time * 0.02));
    float combined_noise = (n1 + 0.5 * n2) / 1.5;
    
    // Quantize noise value for the low-poly/fragmented look
    float steps = 8.0;
    float quantized = floor(combined_noise * steps) / steps;
    
    // Map noise value to dark tones #000000 to #1A1A1A (approx. 0.0 to 0.1)
    vec3 color_dark = vec3(0.0, 0.0, 0.0);
    vec3 color_grey = vec3(0.09, 0.09, 0.09);
    vec3 final_color = mix(color_dark, color_grey, (quantized + 1.0) * 0.5);
    
    // Add a very subtle radial vignette
    float dist_center = distance(st, vec2(0.5));
    final_color *= (1.0 - dist_center * 0.5);
    
    gl_FragColor = vec4(final_color, 1.0);
  }
`;

export default function HeroWebGL() {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const scrollRef = useRef<number>(0);
	const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

	useEffect(() => {
		const handleScroll = () => {
			scrollRef.current = window.scrollY / window.innerHeight;
		};

		const handleMouseMove = (e: MouseEvent) => {
			// Map mouse to range [-1.0, 1.0]
			mouseRef.current = {
				x: (e.clientX / window.innerWidth) * 2 - 1,
				y: -(e.clientY / window.innerHeight) * 2 + 1,
			};
		};

		window.addEventListener("scroll", handleScroll);
		window.addEventListener("mousemove", handleMouseMove);

		return () => {
			window.removeEventListener("scroll", handleScroll);
			window.removeEventListener("mousemove", handleMouseMove);
		};
	}, []);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		const gl = canvas.getContext("webgl");
		if (!gl) {
			console.error("WebGL not supported");
			return;
		}

		// Compilation helper
		const createShader = (type: number, source: string) => {
			const shader = gl.createShader(type);
			if (!shader) return null;
			gl.shaderSource(shader, source);
			gl.compileShader(shader);
			if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
				console.error("Shader compile error:", gl.getShaderInfoLog(shader));
				gl.deleteShader(shader);
				return null;
			}
			return shader;
		};

		const vertexShader = createShader(gl.VERTEX_SHADER, VERTEX_SHADER);
		const fragmentShader = createShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
		if (!vertexShader || !fragmentShader) return;

		const program = gl.createProgram();
		if (!program) return;
		gl.attachShader(program, vertexShader);
		gl.attachShader(program, fragmentShader);
		gl.linkProgram(program);

		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
			console.error("Program link error:", gl.getProgramInfoLog(program));
			return;
		}

		// biome-ignore lint/correctness/useHookAtTopLevel: WebGL native method, not a React hook
		gl.useProgram(program);

		// Quad geometry setup
		const positionBuffer = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
		const vertices = new Float32Array([
			-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1,
		]);
		gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

		const positionLoc = gl.getAttribLocation(program, "position");
		gl.enableVertexAttribArray(positionLoc);
		gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

		// Uniform locations
		const resolutionLoc = gl.getUniformLocation(program, "u_resolution");
		const timeLoc = gl.getUniformLocation(program, "u_time");
		const scrollLoc = gl.getUniformLocation(program, "u_scroll");
		const mouseLoc = gl.getUniformLocation(program, "u_mouse");

		let animationFrameId = 0;
		let time = 0;

		// Resize handler
		const resizeCanvas = () => {
			const displayWidth = canvas.clientWidth;
			const displayHeight = canvas.clientHeight;
			if (canvas.width !== displayWidth || canvas.height !== displayHeight) {
				canvas.width = displayWidth;
				canvas.height = displayHeight;
				gl.viewport(0, 0, canvas.width, canvas.height);
			}
		};

		// Render loop
		const render = () => {
			resizeCanvas();

			time += 0.05;
			gl.uniform2f(resolutionLoc, canvas.width, canvas.height);
			gl.uniform1f(timeLoc, time);
			gl.uniform1f(scrollLoc, scrollRef.current);
			gl.uniform2f(mouseLoc, mouseRef.current.x, mouseRef.current.y);

			gl.clearColor(0, 0, 0, 1);
			gl.clear(gl.COLOR_BUFFER_BIT);
			gl.drawArrays(gl.TRIANGLES, 0, 6);

			animationFrameId = requestAnimationFrame(render);
		};

		render();

		return () => {
			cancelAnimationFrame(animationFrameId);
			gl.deleteBuffer(positionBuffer);
			gl.deleteProgram(program);
		};
	}, []);

	useEffect(() => {
		// Animate letters in the hero title
		gsap.fromTo(
			".hero-char",
			{ filter: "blur(12px)", opacity: 0, y: 40 },
			{
				filter: "blur(0px)",
				opacity: 1,
				y: 0,
				stagger: 0.05,
				duration: 1.2,
				ease: "power3.out",
				delay: 0.8,
			},
		);

		// Animate hero subheading paragraph
		gsap.fromTo(
			".hero-sub",
			{ filter: "blur(8px)", opacity: 0, y: 20 },
			{
				filter: "blur(0px)",
				opacity: 1,
				y: 0,
				duration: 1.2,
				ease: "power3.out",
				delay: 1.4,
			},
		);
	}, []);

	return (
		<section className="relative h-screen w-full bg-primary-dark overflow-hidden select-none">
			{/* Background WebGL canvas */}
			<canvas
				ref={canvasRef}
				className="absolute inset-0 h-full w-full block"
			/>

			{/* Hero Content Overlay */}
			<div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10">
				<h1 className="font-heading text-7xl md:text-[10rem] lg:text-[13rem] font-bold uppercase tracking-tighter leading-none text-primary-light flex flex-wrap justify-center">
					{"THE COMPANY".split("").map((char, i) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: stable letter strings
						<span key={i} className="hero-char inline-block">
							{char === " " ? "\u00A0" : char}
						</span>
					))}
				</h1>
				<p className="hero-sub font-serif text-lg md:text-2xl italic lowercase text-text-muted-2 mt-6 max-w-xl md:max-w-2xl leading-relaxed">
					we build websites that work as pipelines, not placeholders.
				</p>
			</div>

			{/* Rotating Circle Text Stamp in Bottom Right */}
			<div className="absolute bottom-12 right-12 size-36 md:size-44 z-10 flex items-center justify-center text-primary-light/40 pointer-events-none select-none">
				<svg
					viewBox="0 0 100 100"
					className="w-full h-full animate-spin"
					style={{ animationDuration: "25s" }}
				>
					<title>The Company Rotating Badge</title>
					<path
						id="circleStampPath"
						d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
						fill="none"
					/>
					<text className="font-heading text-[7.5px] uppercase font-bold fill-current tracking-[0.25em]">
						<textPath href="#circleStampPath" startOffset="0%">
							THE COMPANY · DESIGN & ENGINEERING ·&nbsp;
						</textPath>
					</text>
				</svg>
			</div>
		</section>
	);
}
