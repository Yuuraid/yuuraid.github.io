import type { LocalizedText } from '../i18n/ui';

export interface GalleryItem {
	id: string;
	thumb: string;
	full: string;
	alt: LocalizedText;
	caption: LocalizedText;
	/** Optional artist handle from cg/credits.txt */
	credit?: string;
	width: number;
	height: number;
	originalUrl?: string;
}

export const galleryItems: GalleryItem[] = [
	{
		id: 'yuuras-desk',
		thumb: '/projects/born4yuu/media/cg/thumb/yuuras-desk.webp',
		full: '/projects/born4yuu/media/cg/full/yuuras-desk.webp',
		caption: {
			id: 'Meja Yuura',
			en: "Yuura's Desk",
		},
		alt: {
			id: 'CG — Meja Yuura',
			en: "CG — Yuura's Desk",
		},
		credit: '@exprayzero',
		width: 1920,
		height: 1080,
	},
	{
		id: 'mysterious-guy',
		thumb: '/projects/born4yuu/media/cg/thumb/mysterious-guy.webp',
		full: '/projects/born4yuu/media/cg/full/mysterious-guy.webp',
		caption: {
			id: 'Sosok Misterius',
			en: 'Mysterious Guy',
		},
		alt: {
			id: 'CG — Sosok Misterius',
			en: 'CG — Mysterious Guy',
		},
		credit: '@27niver',
		width: 1920,
		height: 1080,
	},
	{
		id: 'hug-scene',
		thumb: '/projects/born4yuu/media/cg/thumb/hug-scene.webp',
		full: '/projects/born4yuu/media/cg/full/hug-scene.webp',
		caption: {
			id: 'Pelukan Hangat',
			en: 'Hug Scene',
		},
		alt: {
			id: 'CG — Pelukan Hangat',
			en: 'CG — Hug Scene',
		},
		credit: '@27niver',
		width: 1920,
		height: 1080,
	},
	{
		id: 'onsen-scene',
		thumb: '/projects/born4yuu/media/cg/thumb/onsen-scene.webp',
		full: '/projects/born4yuu/media/cg/full/onsen-scene.webp',
		caption: {
			id: 'Suasana Onsen',
			en: 'Onsen Scene',
		},
		alt: {
			id: 'CG — Suasana Onsen',
			en: 'CG — Onsen Scene',
		},
		credit: '@TofuBulatt',
		width: 1920,
		height: 1080,
	},
	{
		id: 'shark-rescue',
		thumb: '/projects/born4yuu/media/cg/thumb/shark-rescue.webp',
		full: '/projects/born4yuu/media/cg/full/shark-rescue.webp',
		caption: {
			id: 'Penyelamatan Shark',
			en: "Shark's Rescue",
		},
		alt: {
			id: 'CG — Penyelamatan Shark',
			en: "CG — Shark's Rescue",
		},
		credit: '@GADJEMAN4444',
		width: 1920,
		height: 1080,
	},
	{
		id: 'seiya-vs-akasyah',
		thumb: '/projects/born4yuu/media/cg/thumb/seiya-vs-akasyah.webp',
		full: '/projects/born4yuu/media/cg/full/seiya-vs-akasyah.webp',
		caption: {
			id: 'Seiya vs Akasyah',
			en: 'Seiya vs Akasyah',
		},
		alt: {
			id: 'CG — Seiya vs Akasyah',
			en: 'CG — Seiya vs Akasyah',
		},
		credit: '@GADJEMAN4444',
		width: 1920,
		height: 1201,
	},
	{
		id: 'axia-vs-rian',
		thumb: '/projects/born4yuu/media/cg/thumb/axia-vs-rian.webp',
		full: '/projects/born4yuu/media/cg/full/axia-vs-rian.webp',
		caption: {
			id: 'Axia vs Rian',
			en: 'Axia vs Rian',
		},
		alt: {
			id: 'CG — Axia vs Rian',
			en: 'CG — Axia vs Rian',
		},
		credit: '@GimmieGiri',
		width: 1920,
		height: 1080,
	},
	{
		id: 'yuura-choked',
		thumb: '/projects/born4yuu/media/cg/thumb/yuura-choked.webp',
		full: '/projects/born4yuu/media/cg/full/yuura-choked.webp',
		caption: {
			id: 'Yuura Tercekik',
			en: 'Yuura Choked',
		},
		alt: {
			id: 'CG — Yuura Tercekik',
			en: 'CG — Yuura Choked',
		},
		credit: '@GADJEMAN4444',
		width: 1920,
		height: 1080,
	},
	{
		id: 'aergia-skill',
		thumb: '/projects/born4yuu/media/cg/thumb/aergia-skill.webp',
		full: '/projects/born4yuu/media/cg/full/aergia-skill.webp',
		caption: {
			id: 'Jurus Aergia',
			en: "Aergia's Skill",
		},
		alt: {
			id: 'CG — Jurus Aergia',
			en: "CG — Aergia's Skill",
		},
		credit: '@GimmieGiri',
		width: 1920,
		height: 1122,
	},
	{
		id: 'aergia-awakening',
		thumb: '/projects/born4yuu/media/cg/thumb/aergia-awakening.webp',
		full: '/projects/born4yuu/media/cg/full/aergia-awakening.webp',
		caption: {
			id: 'Kebangkitan Aergia',
			en: "Aergia's Awakening",
		},
		alt: {
			id: 'CG — Kebangkitan Aergia',
			en: "CG — Aergia's Awakening",
		},
		credit: '@LarkMeto',
		width: 1920,
		height: 1284,
	},
	{
		id: 'aergia-anger',
		thumb: '/projects/born4yuu/media/cg/thumb/aergia-anger.webp',
		full: '/projects/born4yuu/media/cg/full/aergia-anger.webp',
		caption: {
			id: 'Amarah Aergia',
			en: "Aergia's Anger",
		},
		alt: {
			id: 'CG — Amarah Aergia',
			en: "CG — Aergia's Anger",
		},
		width: 1920,
		credit: '@exprayzero, @StephenMarkson',
		height: 1440,
	},
	{
		id: 'yuura-cry',
		thumb: '/projects/born4yuu/media/cg/thumb/yuura-cry.webp',
		full: '/projects/born4yuu/media/cg/full/yuura-cry.webp',
		caption: {
			id: 'Tangis Yuura',
			en: 'Yuura Cry',
		},
		alt: {
			id: 'CG — Tangis Yuura',
			en: 'CG — Yuura Cry',
		},
		credit: '@27niver',
		width: 1920,
		height: 1080,
	},
	{
		id: 'yuura-mediate',
		thumb: '/projects/born4yuu/media/cg/thumb/yuura-mediate.webp',
		full: '/projects/born4yuu/media/cg/full/yuura-mediate.webp',
		caption: {
			id: 'Yuura Menengahi',
			en: 'Yuura Mediates',
		},
		alt: {
			id: 'CG — Yuura Menengahi',
			en: 'CG — Yuura Mediates',
		},
		credit: '@exprayzero',
		width: 1920,
		height: 1080,
	},
	{
		id: 'yoyu-resolve',
		thumb: '/projects/born4yuu/media/cg/thumb/yoyu-resolve.webp',
		full: '/projects/born4yuu/media/cg/full/yoyu-resolve.webp',
		caption: {
			id: 'Tekad Yoyu',
			en: "Yoyu's Resolve",
		},
		alt: {
			id: 'CG — Tekad Yoyu',
			en: "CG — Yoyu's Resolve",
		},
		credit: '@exprayzero',
		width: 1920,
		height: 1080,
	},
	{
		id: 'resolution',
		thumb: '/projects/born4yuu/media/cg/thumb/resolution.webp',
		full: '/projects/born4yuu/media/cg/full/resolution.webp',
		caption: {
			id: 'Resolusi',
			en: 'Resolution',
		},
		alt: {
			id: 'CG — Resolusi',
			en: 'CG — Resolution',
		},
		credit: '@exprayzero',
		width: 1920,
		height: 1174,
	},
];
