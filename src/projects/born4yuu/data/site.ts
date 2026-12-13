import type { LocalizedText } from '../i18n/ui';

export interface CreditEntry {
	role: LocalizedText;
	members: string[];
}

export interface LicenceEntry {
	name: string;
	detail: LocalizedText;
	url?: string;
}

export const site = {
	title: 'Born4Yuu',
	tagline: {
		id: 'Bukan Yuura yang hilang, tapi Yuura yang ditemukan.\nSosok yang baru, namun disayang sangat dalam.',
		en: 'Not the Yuura they lost, but the Yuura they found.\nSomeone new, yet loved profound.',
	} satisfies LocalizedText,
	metaDescription: {
		id: 'Born4Yuu — visual novel gratis buatan komunitas Yuuraid sebagai hadiah untuk Yuura. Lihat sinopsis, karakter, galeri CG, OST, dan tautan unduhan.',
		en: 'Born4Yuu — a free Ren\'Py visual novel crafted by Yuuraid as a gift for Yuura. Explore the story, characters, CG gallery, OST, and download.',
	} satisfies LocalizedText,
	media: {
		hero: '/projects/born4yuu/media/hero.webp',
		gameIcon: '/projects/born4yuu/media/game-icon.webp',
		headerIcon: '/assets/icon.png',
		favicon: '/projects/born4yuu/media/favicon.png',
		ogImage: '/projects/born4yuu/media/og-preview.jpg',
	},
	links: {
		downloadDrive:
			'https://drive.google.com/file/d/1PbU-owuBRSTV4ouTmdkJVeZLT1XF5dC0/view',
		downloadItch: null as string | null,
		ostYoutubePlaylist:
			'https://youtube.com/playlist?list=PLT_mmT3SDMkA',
		updatesX: 'https://x.com/YuuraidFanClub',
		discord: 'https://discord.com/invite/A5AK9aU79t',
		communityHome: 'https://yuuraid.github.io/',
	},
	release: {
		sizeLabel: '1.3 GB',
		platforms: ['Windows'],
		/** Optional short install/run note shown in DownloadCta once finalized. */
		installNote: null as LocalizedText | null,
		/** Optional closing dedication line shown in DownloadCta once finalized. */
		dedication: null as LocalizedText | null,
	},
	/**
	 * Flip to true once the team credits list is ready to display in the footer.
	 */
	showTeamSection: false,
	team: [
		{
			role: { id: 'Cerita & Naskah', en: 'Story & Writing' },
			members: ['TBD'],
		},
		{
			role: { id: 'Ilustrasi & CG', en: 'Art & CG' },
			members: ['TBD'],
		},
		{
			role: { id: 'Musik & Audio', en: 'Music & Audio' },
			members: ['TBD'],
		},
		{
			role: { id: 'Pemrograman Ren\'Py', en: 'Ren\'Py Programming' },
			members: ['TBD'],
		},
	] satisfies CreditEntry[],
	licences: [
		{
			name: 'Shippori Mincho',
			detail: {
				id: 'Font judul — SIL Open Font License 1.1',
				en: 'Display font — SIL Open Font License 1.1',
			},
			url: 'https://fonts.google.com/specimen/Shippori+Mincho',
		},
		{
			name: 'Plus Jakarta Sans',
			detail: {
				id: 'Font teks — SIL Open Font License 1.1',
				en: 'Body font — SIL Open Font License 1.1',
			},
			url: 'https://fonts.google.com/specimen/Plus+Jakarta+Sans',
		},
		{
			name: 'Born4Yuu Assets',
			detail: {
				id: 'Karya penggemar non-komersial oleh komunitas Yuuraid untuk Yuura.',
				en: 'Non-commercial fan project created by Yuuraid for Yuura.',
			},
		},
	] satisfies LicenceEntry[],
} as const;
