import type { Lang } from '../i18n/ui';

export interface StoryContent {
	heading: Record<Lang, string>;
	paragraphs: Record<Lang, string[]>;
}

export const story: StoryContent = {
	heading: {
		id: 'Cerita',
		en: 'Story',
	},
	paragraphs: {
		id: [
			'Yuura terbangun di sebuah penginapan bergaya Jepang yang asing, di mana semua orang memperlakukannya sebagai "Yuura" yang mereka sayangi, sosok yang wajahnya persis sama dengannya tapi kehidupannya tidak ia ingat. Takut dan bingung, ia seharian berlari dari para penghuni yang kacau tapi menyayanginya, sambil menyembunyikan bahwa ia berasal dari dunia lain. Saat penyamarannya terbongkar, kasih sayang mereka berubah menjadi kecurigaan dan kekerasan.',
			'Terpojok dan tak tahu siapa dirinya, ia bertemu sosok misterius yang memperlihatkan kenangan yang tak pernah ia jalani dan memintanya memilih langkah berikutnya. Apakah ia akan bertahan atau pergi, dan siapa yang ia pilih untuk menjadi, adalah pertanyaan yang cerita ini serahkan di tangannya.',
		],
		en: [
			'Yuura wakes up in an unfamiliar Japanese-style inn where everyone treats her as the beloved "Yuura" they know, a woman who looks exactly like her but whose life she doesn\'t remember. Scared and confused, she spends the day running from the chaotic residents who adore her, hiding that she\'s from another world. As her cover slips, their affection turns to suspicion and violence.',
			'Cornered and unsure who she is, she meets a mysterious figure who shows her memories she never lived and asks her to choose what comes next. Whether she stays or walks away, and who she decides to be, is the question this story leaves in her hands.',
		],
	},
};
