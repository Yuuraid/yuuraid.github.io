import type { LocalizedText } from '../i18n/ui';

export const site = {
	title: 'PACYUU',
	gameUrl: 'https://pac-yuu.netlify.app/',
	giveaway: {
		/**
		 * How many top leaderboard players win at the deadline.
		 * Single source of truth: every line of copy interpolates this value.
		 */
		qualifyTop: 5,
		/** 1 Jan 2027, 18:00 WIB (UTC+7) = 11:00 UTC */
		deadlineIso: '2027-01-01T11:00:00Z',
	},
	meta: {
		description: {
			id: 'Pac-Yuu Giveaway: mainkan Pac-Yuu, cetak skor tertinggi, dan simpan High Score Card-mu. Top {n} di 1 Jan 2027, 18:00 WIB menang — klaim lewat DM X @YuuraidFanClub atau Discord @nanafi.',
			en: 'The Pac-Yuu Giveaway: play Pac-Yuu, chase the highest score, and save your High Score Card. The Top {n} at 1 Jan 2027, 18:00 WIB win — claim via DM on X @YuuraidFanClub or Discord @nanafi.',
		} satisfies LocalizedText,
	},
	media: {
		logo: '/projects/pacyuu/logo.png',
		banner: '/projects/pacyuu/og-preview.png',
		ogImage: '/projects/pacyuu/og-preview.png',
		ogImageWidth: 600,
		ogImageHeight: 315,
		favicon: '/projects/pacyuu/favicon.png',
		sprites: {
			yuura: '/projects/pacyuu/sprites/yuura.png',
			yoyu: '/projects/pacyuu/sprites/yoyu.png',
			powerYoyu: '/projects/pacyuu/sprites/power-yoyu.png',
			superYoyu: '/projects/pacyuu/sprites/super-yoyu.png',
			galih1: '/projects/pacyuu/sprites/galih-1.png',
			galih2: '/projects/pacyuu/sprites/galih-2.png',
			galih3: '/projects/pacyuu/sprites/galih-3.png',
			galih4: '/projects/pacyuu/sprites/galih-4.png',
		},
	},
	links: {
		socials: '/socials/',
		x: 'https://x.com/YuuraidFanClub',
		discord: 'https://discord.com/users/434750647972265984',
		communityHome: '/',
	},
} as const;
