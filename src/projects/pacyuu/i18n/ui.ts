export type Lang = 'id' | 'en';

export const DEFAULT_LANG: Lang = 'id';

export function getPacyuuUrl(lang: Lang): string {
	return lang === DEFAULT_LANG ? '/projects/pacyuu/' : `/projects/pacyuu/${lang}/`;
}

export function getAlternateLang(lang: Lang): Lang {
	return lang === 'id' ? 'en' : 'id';
}

export const ui = {
	en: {
		pageTitle: 'Pac-Yuu Giveaway — Yuuraid',
		skipToContent: 'Skip to content',
		brandBadge: 'GIVEAWAY',
		topSocials: 'SOCIALS',
		topSocialsLabel: 'Open Yuuraid socials page',
		langSwitchShort: 'ID',
		langSwitchLabel: 'Switch to Indonesian',
		heroKicker: 'PAC-YUU GIVEAWAY // 1 JAN 2027',
		heroSub: '4 ROTATING MAPS // YOZAKURA RYOKAN & YOZAKURA KOUBOOU',
		heroLead:
			'A Yuuraid arcade Pac-Man. Yuura runs 4 rotating maps across Yozakura Ryokan & Yozakura Kouboou, munching YoYu while dodging Galih and the red panda gang. Chase a high score, submit your run, and save your High Score Card — the highest score at 1 Jan 2027, 18:00 WIB wins.',
		heroArtAlt: 'Pac-Yuu banner: Yuura munching YoYu while Galih the red panda gives chase',
		ctaPlay: 'START RUN',
		ctaPlayNote: 'FREE · PLAYS IN YOUR BROWSER · OPENS IN A NEW TAB',
		ctaHow: 'HOW TO WIN',
		ctaEndedNote: 'EVENT IS OVER — NEW SCORES NO LONGER COUNT',
		countLabel: 'EVENT ENDS IN',
		countDeadline: '1 JAN 2027 // 18:00 WIB',
		countUnitDays: 'DAYS',
		countUnitHours: 'HRS',
		countUnitMins: 'MIN',
		countUnitSecs: 'SEC',
		endedTitle: 'EVENT ENDED',
		endedText:
			'The giveaway window is closed. Scores submitted after 1 Jan 2027, 18:00 WIB no longer count as winning scores. Watch X @YuuraidFanClub for the winner announcement.',
		hudWinLabel: 'PRIZE',
		hudWinValue: 'TOP SCORE',
		hudDeadlineLabel: 'DEADLINE',
		hudDeadlineValue: '18:00 WIB',
		hudEntryLabel: 'ENTRY',
		hudEntryValue: 'FREE',
		howToTitle: 'HOW TO WIN',
		howToSub: '4 STEPS // ONE HIGH SCORE CARD',
		step1Title: 'PLAY THE GAME',
		step1Body:
			'Open Pac-Yuu, hit START RUN, and munch YoYu across 4 rotating maps. Move with arrows or WASD. No sign-up needed.',
		step2Title: 'GET THE HIGHEST SCORE',
		step2Body:
			'Submit your run to the verified leaderboard. Your best score per username counts, and only scores submitted before 1 Jan 2027, 18:00 WIB are eligible to win.',
		step3Title: 'SAVE YOUR HIGH SCORE CARD',
		step3Body:
			'Once your run is submitted, the game shows your VERIFIED High Score Card. Hit SAVE IMAGE and keep the PNG safe — it is your proof when claiming.',
		step4Title: 'WAIT FOR THE ANNOUNCEMENT',
		step4Body:
			'Follow X @YuuraidFanClub. The winner is announced there after the event ends. If it is you, claim your prize by DM.',
		cardSectionTitle: 'MEET YOUR HIGH SCORE CARD',
		cardSectionSub: 'WHAT TO KEEP AND WHAT TO SHOW WHEN CLAIMING',
		cardMockLabel: 'Example High Score Card from Pac-Yuu',
		cardMockKicker: 'PAC-YUU HIGH SCORE CARD',
		cardMockVerified: 'VERIFIED',
		cardMockName: 'nnf#K7QP',
		cardMockScore: '15,820',
		cardMockRank: '#1',
		cardMockLevel: '3',
		cardMockDate: 'VERIFIED 2027-01-01',
		cardMockNote:
			'KEEP THIS CARD FOR THE GIVEAWAY · CLAIM BY DM: X @YuuraidFanClub OR DISCORD @nanafi',
		cardMockCaption: 'SAMPLE CARD // NOT A REAL SCORE',
		explainNameLabel: 'name#TAG',
		explainNamePill: 'PUBLIC KEY',
		explainNameBody:
			'The 4 random letters after # are your public key. The tag is tied to your player identity, so it must be visible on the card when you claim.',
		explainScoreLabel: 'SCORE',
		explainScoreBody: 'Your best verified score.',
		explainRankLabel: 'RANK',
		explainRankBody: 'Your leaderboard position when the card was issued.',
		explainDateLabel: 'VERIFIED 2027-01-01',
		explainDateBody: 'The date your run finished server verification.',
		explainSaveLabel: 'SAVE IMAGE',
		explainSaveBody:
			'The in-game button that downloads the card as a PNG. This is the file you send when claiming.',
		claimTitle: 'TOP SCORE AT THE DEADLINE WINS',
		claimIntro:
			'When the countdown hits zero on 1 Jan 2027, 18:00 WIB, the player with the highest score on the verified leaderboard wins. Scores submitted after that time do not count — even if they would have topped the leaderboard.',
		claimPrizeNote:
			'The winner and prize details are announced on X @YuuraidFanClub after the event ends.',
		claimStep1: 'Check the announcement on X @YuuraidFanClub after 1 Jan 2027, 18:00 WIB.',
		claimStep2: 'If you hold the top score, DM us on X or Discord.',
		claimStep3:
			'Attach your High Score Card image — the public key (#TAG) must be visible on the card.',
		claimX: 'X @YuuraidFanClub',
		claimDiscord: 'DISCORD @nanafi',
		footerNote: 'Pac-Yuu Giveaway — part of Partai Yuuraid Family.',
		footerPlay: 'PLAY PAC-YUU',
		footerSocials: 'SOCIALS',
		footerX: 'X @YuuraidFanClub',
	},
	id: {
		pageTitle: 'Pac-Yuu Giveaway — Yuuraid',
		skipToContent: 'Langsung ke isi',
		brandBadge: 'GIVEAWAY',
		topSocials: 'SOCIALS',
		topSocialsLabel: 'Buka halaman socials Yuuraid',
		langSwitchShort: 'EN',
		langSwitchLabel: 'Beralih ke Bahasa Inggris',
		heroKicker: 'PAC-YUU GIVEAWAY // 1 JAN 2027',
		heroSub: '4 ROTATING MAPS // YOZAKURA RYOKAN & YOZAKURA KOUBOOU',
		heroLead:
			'Arcade Pac-Man ala Yuuraid. Yuura lari di 4 peta bergilir Yozakura Ryokan & Yozakura Kouboou, melahap YoYu sambil kabur dari Galih dan geng red panda. Cetak skor, submit run-mu, dan simpan High Score Card — skor tertinggi di 1 Jan 2027, 18:00 WIB menang.',
		heroArtAlt: 'Banner Pac-Yuu: Yuura melahap YoYu sementara Galih si red panda mengejar',
		ctaPlay: 'START RUN',
		ctaPlayNote: 'GRATIS · LANGSUNG DI BROWSER · BUKA TAB BARU',
		ctaHow: 'CARA MENANG',
		ctaEndedNote: 'EVENT SUDAH SELESAI — SKOR BARU TIDAK DIHITUNG LAGI',
		countLabel: 'EVENT BERAKHIR DALAM',
		countDeadline: '1 JAN 2027 // 18:00 WIB',
		countUnitDays: 'HARI',
		countUnitHours: 'JAM',
		countUnitMins: 'MENIT',
		countUnitSecs: 'DETIK',
		endedTitle: 'EVENT SELESAI',
		endedText:
			'Periode giveaway sudah ditutup. Skor yang masuk setelah 1 Jan 2027, 18:00 WIB tidak dihitung sebagai pemenang. Cek pengumuman pemenang di X @YuuraidFanClub.',
		hudWinLabel: 'HADIAH',
		hudWinValue: 'SKOR TERTINGGI',
		hudDeadlineLabel: 'DEADLINE',
		hudDeadlineValue: '18:00 WIB',
		hudEntryLabel: 'IKUT',
		hudEntryValue: 'GRATIS',
		howToTitle: 'CARA MENANG',
		howToSub: '4 LANGKAH // SATU HIGH SCORE CARD',
		step1Title: 'MAIN GAME-NYA',
		step1Body:
			'Buka Pac-Yuu, tekan START RUN, dan lahap YoYu di 4 peta bergilir. Gerak pakai panah atau WASD. Nggak perlu daftar akun.',
		step2Title: 'CETAK SKOR TERTINGGI',
		step2Body:
			'Submit run-mu ke leaderboard terverifikasi. Skor terbaik per username yang dihitung, dan cuma skor yang masuk sebelum 1 Jan 2027, 18:00 WIB yang berhak menang.',
		step3Title: 'SIMPAN HIGH SCORE CARD',
		step3Body:
			'Begitu run ter-submit, game menampilkan High Score Card bertanda VERIFIED. Tekan SAVE IMAGE dan simpan PNG-nya baik-baik — kartu itu bukti klaim hadiahmu.',
		step4Title: 'TUNGGU PENGUMUMAN',
		step4Body:
			'Pantau X @YuuraidFanClub. Pemenang diumumkan setelah event berakhir. Kalau kamu pemenangnya, klaim hadiahnya lewat DM.',
		cardSectionTitle: 'KENALI HIGH SCORE CARD',
		cardSectionSub: 'INI YANG HARUS KAMU SIMPAN DAN TUNJUKKAN SAAT KLAIM',
		cardMockLabel: 'Contoh High Score Card dari Pac-Yuu',
		cardMockKicker: 'PAC-YUU HIGH SCORE CARD',
		cardMockVerified: 'VERIFIED',
		cardMockName: 'nnf#K7QP',
		cardMockScore: '15,820',
		cardMockRank: '#1',
		cardMockLevel: '3',
		cardMockDate: 'VERIFIED 2027-01-01',
		cardMockNote:
			'KEEP THIS CARD FOR THE GIVEAWAY · CLAIM BY DM: X @YuuraidFanClub OR DISCORD @nanafi',
		cardMockCaption: 'CONTOH KARTU // BUKAN SKOR ASLI',
		explainNameLabel: 'name#TAG',
		explainNamePill: 'PUBLIC KEY',
		explainNameBody:
			'Empat huruf random setelah # adalah public key-mu. Tag ini terikat ke identitas pemainmu, jadi wajib kelihatan di kartu saat klaim.',
		explainScoreLabel: 'SCORE',
		explainScoreBody: 'Skor terbaik terverifikasi milikmu.',
		explainRankLabel: 'RANK',
		explainRankBody: 'Posisimu di leaderboard saat kartu diterbitkan.',
		explainDateLabel: 'VERIFIED 2027-01-01',
		explainDateBody: 'Tanggal run-mu selesai diverifikasi server.',
		explainSaveLabel: 'SAVE IMAGE',
		explainSaveBody:
			'Tombol di game yang mengunduh kartu sebagai PNG. File inilah yang kamu kirim saat klaim.',
		claimTitle: 'SKOR TERTINGGI SAAT DEADLINE MENANG',
		claimIntro:
			'Pas countdown habis di 1 Jan 2027, 18:00 WIB, pemain dengan skor tertinggi di leaderboard terverifikasi menang. Skor yang masuk setelah waktu itu nggak dihitung — walaupun akhirnya jadi skor tertinggi.',
		claimPrizeNote:
			'Pemenang dan info hadiah diumumkan di X @YuuraidFanClub setelah event berakhir.',
		claimStep1: 'Cek pengumuman di X @YuuraidFanClub setelah 1 Jan 2027, 18:00 WIB.',
		claimStep2: 'Kalau skormu yang tertinggi, DM kami di X atau Discord.',
		claimStep3:
			'Lampirkan gambar High Score Card-mu — public key (#TAG) wajib terlihat di kartu.',
		claimX: 'X @YuuraidFanClub',
		claimDiscord: 'DISCORD @nanafi',
		footerNote: 'Pac-Yuu Giveaway — bagian dari Partai Yuuraid Family.',
		footerPlay: 'MAIN PAC-YUU',
		footerSocials: 'SOCIALS',
		footerX: 'X @YuuraidFanClub',
	},
} as const;

export type UiKey = keyof typeof ui.en;

export function t(lang: Lang, key: UiKey, vars?: Record<string, string | number>): string {
	const template: string = ui[lang][key] ?? ui.en[key];
	if (!vars) return template;
	return template.replace(/\{(\w+)\}/g, (match, name: string) =>
		name in vars ? String(vars[name]) : match
	);
}
