export interface NavLink {
	title: string;
	href: string;
	src: string;
}

export const links: NavLink[] = [
	{
		title: "Work",
		href: "#work",
		src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
	},
	{
		title: "Services",
		href: "#services",
		src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
	},
	{
		title: "Approach",
		href: "#studio",
		src: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=600&q=80",
	},
	{
		title: "Process",
		href: "#archive",
		src: "https://images.unsplash.com/photo-1501472312651-726afd116ff1?auto=format&fit=crop&w=600&q=80",
	},
	{
		title: "Contact",
		href: "#contact",
		src: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80",
	},
];

export interface FooterLink {
	title: string;
	href: string;
	external?: boolean;
}

export const footerLinks: FooterLink[] = [
	{ title: "Twitter", href: "https://twitter.com", external: true },
	{ title: "Instagram", href: "https://instagram.com", external: true },
	{ title: "LinkedIn", href: "https://linkedin.com", external: true },
	{ title: "Awwwards", href: "https://www.awwwards.com", external: true },
];
