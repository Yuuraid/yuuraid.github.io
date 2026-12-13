export type Lang = 'id' | 'en';

export const DEFAULT_LANG: Lang = 'id';

/**
 * Single source of truth for Born4Yuu route URLs.
 * If the site ever switches to org-wide /en/projects/born4yuu/,
 * only this function and the en/index.astro route file need to move.
 */
export function getBorn4YuuUrl(lang: Lang): string {
	return lang === DEFAULT_LANG
		? '/projects/born4yuu/'
		: `/projects/born4yuu/${lang}/`;
}

export function getAlternateLang(lang: Lang): Lang {
	return lang === 'id' ? 'en' : 'id';
}

export type LocalizedText = {
	en: string;
	id?: string;
};

/** Picks the requested language, falling back to English when a translation is missing. */
export function pickText(text: LocalizedText, lang: Lang): string {
	return text[lang] ?? text.en;
}

export const ui = {
	en: {
		pageTitle: 'Born4Yuu — Visual Novel',
		skipToContent: 'Skip to content',
		navLabel: 'Primary navigation',
		navStory: 'Story',
		navCharacters: 'Characters',
		navStaff: 'Staff',
		navGallery: 'Gallery',
		navOst: 'OST',
		switchLangShort: 'ID',
		switchLangLabel: 'Switch to Indonesian',
		themeToggleLabel: 'Toggle color theme',
		themeDark: 'Dark',
		themeLight: 'Light',
		menuOpen: 'Open navigation menu',
		menuClose: 'Close navigation menu',
		downloadCta: 'Download',
		heroArtAlt: 'Born4Yuu key visual — Yuura lighting a candle in a Japanese inn',
		charactersHeading: 'Characters',
		charactersHint:
			'Cycle each group with the arrows or swipe, then click a solid-ring character to view their sheet.',
		charactersPrevChar: 'Previous character',
		charactersNextChar: 'Next character',
		charactersSelectChar: 'Show character',
		charactersViewSheet: 'View character sheet',
		charactersCloseDialog: 'Close character sheet',
		charactersSheetPlaceholder: '16:9 Character Showcase Sheet',
		staffHeading: 'MAIN STAFF',
		staffSubtitle: 'Born4Yuu Project Team',
		castHeading: 'CAST',
		castSubtitle: 'Voice Cast',
		specialThanksHeading: 'Special Thanks',
		galleryTitle: 'CG Galleries',
		galleryHint: 'Click the preview to open full screen, or browse with the arrows and thumbnails.',
		galleryPrev: 'Previous CG',
		galleryNext: 'Next CG',
		galleryThumbList: 'CG thumbnails',
		galleryOpenLightbox: 'Expand',
		galleryCloseLightbox: 'Close CG lightbox',
		galleryViewOriginal: 'View original',
		galleryCreditPrefix: 'Art by',
		ostTitle: 'OST Collections',
		ostComposerPrefix: 'by',
		ostPrevTrack: 'Previous track',
		ostNextTrack: 'Next track',
		ostPlayTrack: 'Play on YouTube',
		ostClosePlayer: 'Back to cover',
		ostTracklistLabel: 'Soundtrack track list',
		ostOpenPlaylist: 'Open full YouTube playlist',
		ctaHeading: 'Enjoy the game now!',
		ctaDownloadDrive: 'Download (Google Drive)',
		ctaDownloadItch: 'Get on itch.io',
		footerLinksHeading: 'Links',
		footerDownload: 'Download (Google Drive)',
		footerSoundtrack: 'Soundtrack (YouTube)',
		footerUpdates: 'Updates on X',
		footerDiscord: 'Discord',
		footerCommunity: 'Yuuraid Home',
		footerCreditsHeading: 'Credits & Licences',
		footerTeamHeading: 'Project Team',
		footerFootnote: 'Made as a community gift for Yuura.',
	},
	id: {
		pageTitle: 'Born4Yuu — Visual Novel',
		skipToContent: 'Langsung ke isi',
		navLabel: 'Navigasi utama',
		navStory: 'Cerita',
		navCharacters: 'Karakter',
		navStaff: 'Tim',
		navGallery: 'Galeri',
		navOst: 'OST',
		switchLangShort: 'EN',
		switchLangLabel: 'Beralih ke Bahasa Inggris',
		themeToggleLabel: 'Ganti tema warna',
		themeDark: 'Gelap',
		themeLight: 'Terang',
		menuOpen: 'Buka menu navigasi',
		menuClose: 'Tutup menu navigasi',
		downloadCta: 'Unduh',
		heroArtAlt: 'Ilustrasi utama Born4Yuu — Yuura menyalakan lilin di penginapan Jepang',
		charactersHeading: 'Karakter',
		charactersHint:
			'Geser atau tekan panah di tiap kelompok, lalu klik karakter berbingkai utuh untuk melihat kartunya.',
		charactersPrevChar: 'Karakter sebelumnya',
		charactersNextChar: 'Karakter berikutnya',
		charactersSelectChar: 'Tampilkan karakter',
		charactersViewSheet: 'Lihat kartu karakter',
		charactersCloseDialog: 'Tutup kartu karakter',
		charactersSheetPlaceholder: 'Kartu Karakter 16:9',
		staffHeading: 'TIM PROYEK',
		staffSubtitle: 'Main Staff Born4Yuu',
		castHeading: 'PENGISI SUARA',
		castSubtitle: 'Cast',
		specialThanksHeading: 'Terima Kasih Khusus',
		galleryTitle: 'Galeri CG',
		galleryHint: 'Klik pratinjau untuk layar penuh, atau jelajahi dengan panah dan daftar mini.',
		galleryPrev: 'CG sebelumnya',
		galleryNext: 'CG berikutnya',
		galleryThumbList: 'Daftar pratinjau CG',
		galleryOpenLightbox: 'Perbesar',
		galleryCloseLightbox: 'Tutup pratinjau CG',
		galleryViewOriginal: 'Lihat versi asli',
		galleryCreditPrefix: 'Ilustrasi oleh',
		ostTitle: 'Koleksi OST',
		ostComposerPrefix: 'oleh',
		ostPrevTrack: 'Trek sebelumnya',
		ostNextTrack: 'Trek berikutnya',
		ostPlayTrack: 'Putar di YouTube',
		ostClosePlayer: 'Kembali ke sampul',
		ostTracklistLabel: 'Daftar trek soundtrack',
		ostOpenPlaylist: 'Buka playlist lengkap di YouTube',
		ctaHeading: 'Mainkan sekarang!',
		ctaDownloadDrive: 'Unduh (Google Drive)',
		ctaDownloadItch: 'Buka di itch.io',
		footerLinksHeading: 'Tautan',
		footerDownload: 'Unduh (Google Drive)',
		footerSoundtrack: 'Soundtrack (YouTube)',
		footerUpdates: 'Pembaruan di X',
		footerDiscord: 'Discord',
		footerCommunity: 'Beranda Yuuraid',
		footerCreditsHeading: 'Kredit & Lisensi',
		footerTeamHeading: 'Tim Proyek',
		footerFootnote: 'Dibuat sebagai hadiah komunitas untuk Yuura.',
	},
} as const;

export type UiKey = keyof typeof ui.en;

export function t(lang: Lang, key: UiKey): string {
	return ui[lang][key] ?? ui.en[key];
}
