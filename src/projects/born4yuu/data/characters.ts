import type { LocalizedText } from '../i18n/ui';
import type { TeamId } from './teams';

export interface Character {
	id: string;
	team: TeamId;
	name: string;
	/** Set false when a character does not yet have a showcase sheet (non-clickable circle). */
	detail: boolean;
	/** Short epithet/title shown under the circle and below the popup showcase image. */
	title?: LocalizedText;
	/** Normalized transparent WebP sprite rendered inside the thin-stroke group circle. */
	sprite: string;
	/** 16:9 landscape character showcase sheet extracted from Born4Yuu Character Showcase.pdf. */
	showcaseSheet?: string;
	/** Accessible alt summary for the showcase sheet image. */
	showcaseAlt?: LocalizedText;
}

export const characters: Character[] = [
	// Group 1 (Top-Right): The Inn Folk / Warga Penginapan
	{
		id: 'yuura',
		team: 'folk',
		name: 'Yuura',
		detail: true,
		title: {
			id: 'Pencuri Bayangan',
			en: 'Phantom Thief',
		},
		sprite: '/projects/born4yuu/media/sprites/yuura.webp',
		showcaseSheet: '/projects/born4yuu/media/sheets/yuura.webp',
		showcaseAlt: {
			id: 'Kartu karakter Yuura (Variant) — Phantom Thief',
			en: 'Character showcase sheet for Yuura (Variant) — Phantom Thief',
		},
	},
	{
		id: 'pria-misterius',
		team: 'folk',
		name: 'Pria Misterius',
		detail: true,
		title: {
			id: '???',
			en: '???',
		},
		sprite: '/projects/born4yuu/media/sprites/pria-misterius.webp',
		showcaseSheet: '/projects/born4yuu/media/sheets/pria-misterius.webp',
		showcaseAlt: {
			id: 'Kartu karakter Pria Misterius',
			en: 'Character showcase sheet for Pria Misterius',
		},
	},
	{
		id: 'josua',
		team: 'folk',
		name: 'Josua',
		detail: false,
		sprite: '/projects/born4yuu/media/sprites/josua.webp',
	},
	{
		id: 'ibe',
		team: 'folk',
		name: 'Ibe',
		detail: false,
		sprite: '/projects/born4yuu/media/sprites/ibe.webp',
	},
	{
		id: 'taro',
		team: 'folk',
		name: 'Taro',
		detail: true,
		title: {
			id: 'Ilustrator Penginapan',
			en: "Inn's Illustrator",
		},
		sprite: '/projects/born4yuu/media/sprites/taro.webp',
		showcaseSheet: '/projects/born4yuu/media/sheets/taro.webp',
		showcaseAlt: {
			id: 'Kartu karakter Taro — Ilustrator Penginapan',
			en: "Character showcase sheet for Taro — Inn's Illustrator",
		},
	},
	{
		id: 'haruto',
		team: 'folk',
		name: 'Haruto',
		detail: true,
		title: {
			id: 'Penyair Penginapan',
			en: "Inn's Poet",
		},
		sprite: '/projects/born4yuu/media/sprites/haruto.webp',
		showcaseSheet: '/projects/born4yuu/media/sheets/haruto.webp',
		showcaseAlt: {
			id: 'Kartu karakter Haruto — Penyair Penginapan',
			en: "Character showcase sheet for Haruto — Inn's Poet",
		},
	},

	// Group 2 (Middle-Left): The Guardians / Para Penjaga
	{
		id: 'shark',
		team: 'guardians',
		name: 'Shark',
		detail: true,
		title: {
			id: 'Pengubah Wujud Pemalu',
			en: 'Timid Shapeshifter',
		},
		sprite: '/projects/born4yuu/media/sprites/shark.webp',
		showcaseSheet: '/projects/born4yuu/media/sheets/shark.webp',
		showcaseAlt: {
			id: 'Kartu karakter Shark — Pengubah Wujud Pemalu',
			en: 'Character showcase sheet for Shark — Timid Shapeshifter',
		},
	},
	{
		id: 'rian',
		team: 'guardians',
		name: 'Rian',
		detail: true,
		title: {
			id: 'Pawang Satwa Tangguh',
			en: 'Daunting Zoo Keeper',
		},
		sprite: '/projects/born4yuu/media/sprites/rian.webp',
		showcaseSheet: '/projects/born4yuu/media/sheets/rian.webp',
		showcaseAlt: {
			id: 'Kartu karakter Rian — Pawang Satwa Tangguh',
			en: 'Character showcase sheet for Rian — Daunting Zoo Keeper',
		},
	},
	{
		id: 'seiya',
		team: 'guardians',
		name: 'Seiya',
		detail: true,
		title: {
			id: 'Petualang Penuh Rasa Ingin Tahu',
			en: 'Inquisitive Adventurer',
		},
		sprite: '/projects/born4yuu/media/sprites/seiya.webp',
		showcaseSheet: '/projects/born4yuu/media/sheets/seiya.webp',
		showcaseAlt: {
			id: 'Kartu karakter Seiya — Petualang Penuh Rasa Ingin Tahu',
			en: 'Character showcase sheet for Seiya — Inquisitive Adventurer',
		},
	},
	{
		id: 'dawam',
		team: 'guardians',
		name: 'Dawam',
		detail: true,
		title: {
			id: 'Penegak Setia',
			en: 'Loyal Enforcer',
		},
		sprite: '/projects/born4yuu/media/sprites/dawam.webp',
		showcaseSheet: '/projects/born4yuu/media/sheets/dawam.webp',
		showcaseAlt: {
			id: 'Kartu karakter Dawam — Penegak Setia',
			en: 'Character showcase sheet for Dawam — Loyal Enforcer',
		},
	},

	// Group 3 (Bottom-Right): The Real Yuura Seekers / Pencari Yuura Asli
	{
		id: 'aergia',
		team: 'seekers',
		name: 'Aergia',
		detail: true,
		title: {
			id: 'Penyihir Sunyi',
			en: 'Silent Sorcerer',
		},
		sprite: '/projects/born4yuu/media/sprites/aergia.webp',
		showcaseSheet: '/projects/born4yuu/media/sheets/aergia.webp',
		showcaseAlt: {
			id: 'Kartu karakter Aergia — Penyihir Sunyi',
			en: 'Character showcase sheet for Aergia — Silent Sorcerer',
		},
	},
	{
		id: 'akasyah',
		team: 'seekers',
		name: 'Akasyah',
		detail: true,
		title: {
			id: 'Pelari Cepat Berapi-api',
			en: 'Combustive Speedster',
		},
		sprite: '/projects/born4yuu/media/sprites/akasyah.webp',
		showcaseSheet: '/projects/born4yuu/media/sheets/akasyah.webp',
		showcaseAlt: {
			id: 'Kartu karakter Akasyah — Pelari Cepat Berapi-api',
			en: 'Character showcase sheet for Akasyah — Combustive Speedster',
		},
	},
	{
		id: 'dityo',
		team: 'seekers',
		name: 'Dityo',
		detail: true,
		title: {
			id: 'Perajin Jenius',
			en: 'Genius Crafter',
		},
		sprite: '/projects/born4yuu/media/sprites/dityo.webp',
		showcaseSheet: '/projects/born4yuu/media/sheets/dityo.webp',
		showcaseAlt: {
			id: 'Kartu karakter Dityo — Perajin Jenius',
			en: 'Character showcase sheet for Dityo — Genius Crafter',
		},
	},
	{
		id: 'axiaregis',
		team: 'seekers',
		name: 'Axiaregis',
		detail: true,
		title: {
			id: 'Calon "Femboy" Kacau',
			en: 'Chaotic "Femboy" Wannabe',
		},
		sprite: '/projects/born4yuu/media/sprites/axiaregis.webp',
		showcaseSheet: '/projects/born4yuu/media/sheets/axiaregis.webp',
		showcaseAlt: {
			id: 'Kartu karakter Axiaregis — Chaotic "Femboy" Wannabe',
			en: 'Character showcase sheet for Axiaregis — Chaotic "Femboy" Wannabe',
		},
	},
];
