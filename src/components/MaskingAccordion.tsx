const competencies = [
	{
		num: "01",
		name: "BRAND IDENTITY",
		desc: "Visual systems, strategy, logo marks, and type design.",
	},
	{
		num: "02",
		name: "DIGITAL PRODUCT",
		desc: "Responsive interfaces, user experiences, and design systems.",
	},
	{
		num: "03",
		name: "MOTION AND FILM",
		desc: "3D visual assets, generative media, and kinetic art.",
	},
	{
		num: "04",
		name: "ART DIRECTION",
		desc: "Editorial campaigns, typography hierarchy, and photography.",
	},
	{
		num: "05",
		name: "DESIGN SYSTEMS",
		desc: "Component libraries, UI frameworks, and design tokens.",
	},
];

export default function MaskingAccordion() {
	return (
		<section className="w-full bg-primary-light text-primary-dark py-24 md:py-36 px-6 md:px-24 select-none">
			<div className="max-w-6xl mx-auto flex flex-col gap-12">
				{/* Section Header */}
				<div className="flex flex-col gap-2">
					<span className="font-sans text-xs font-bold tracking-widest text-text-muted-1 uppercase">
						[ CAPABILITIES ]
					</span>
					<h2 className="font-heading text-3xl md:text-5xl font-extrabold uppercase tracking-tighter">
						OUR COMPETENCIES
					</h2>
				</div>

				{/* Competencies List */}
				<div className="flex flex-col border-t border-primary-dark/20 mt-8">
					{competencies.map((comp) => (
						<div
							key={comp.name}
							className="group flex flex-col md:flex-row md:items-center justify-between py-10 border-b border-primary-dark/20 transition-all duration-300 hover:pl-4 hover:pr-4"
							data-cursor="mask"
							data-category={comp.name}
						>
							{/* Left Column: Number + Name */}
							<div className="flex items-center gap-6 md:gap-12 pointer-events-none">
								<span className="font-serif text-lg md:text-xl italic text-text-muted-1">
									{comp.num}
								</span>
								<h3 className="font-heading text-2xl md:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight transition-colors duration-300 group-hover:text-accent-blue">
									{comp.name}
								</h3>
							</div>

							{/* Right Column: Description */}
							<div className="mt-4 md:mt-0 max-w-sm pointer-events-none">
								<p className="font-sans text-sm md:text-base text-text-muted-1">
									{comp.desc}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
