import type { LocalizedText } from '../i18n/ui';

export interface OstTrack {
	id: string;
	title: string;
	composer: string;
	videoId: string;
	cover: string;
	note?: LocalizedText;
}

const COVER_1 = '/projects/born4yuu/media/ost/cover-1.webp';
const COVER_2 = '/projects/born4yuu/media/ost/cover-2.webp';
const COVER_3 = '/projects/born4yuu/media/ost/cover-3.webp';
const COVER_4 = '/projects/born4yuu/media/ost/cover-4.webp';

export const ostTracks: OstTrack[] = [
	// Thumbnail 1
	{
		id: 'where-am-i',
		title: 'Where Am I',
		composer: 'Jack0x01',
		videoId: 'OjxFM72mJKU',
		cover: COVER_1,
	},
	{
		id: 'heeee',
		title: 'Heeee.....',
		composer: 'Jack0x01',
		videoId: 'aFhPFjng6f4',
		cover: COVER_1,
	},
	{
		id: 'heeee-yoyu',
		title: 'Heeee..... (yoyu ver.)',
		composer: 'Jack0x01',
		videoId: 'envmYO47XCQ',
		cover: COVER_1,
	},
	{
		id: 'home',
		title: 'Home',
		composer: 'Jack0x01',
		videoId: 'VvSLNJQs0v4',
		cover: COVER_1,
	},

	// Thumbnail 2
	{
		id: 'a-familiar-stranger',
		title: 'A Familiar Stranger',
		composer: 'KuroZen',
		videoId: 'Pl82cUCDKn8',
		cover: COVER_2,
	},
	{
		id: 'you-like-that-dont-you',
		title: "You Like That, Don't You",
		composer: 'KuroZen',
		videoId: '9UbB38E9x8g',
		cover: COVER_2,
	},
	{
		id: 'you-like-that-dont-you-v2',
		title: "You Like That, Don't You (ver. 2)",
		composer: 'KuroZen',
		videoId: 'vm2aOMgKg9A',
		cover: COVER_2,
	},

	// Thumbnail 3
	{
		id: 'discovery',
		title: 'Discovery',
		composer: 'Jack0x01',
		videoId: 'Nna94n8xn1w',
		cover: COVER_3,
	},
	{
		id: 'memories',
		title: 'Memories',
		composer: 'Jack0x01',
		videoId: 'WNT-lJi7Lto',
		cover: COVER_3,
	},
	{
		id: 'a-strangers-embrace',
		title: "A Stranger's Embrace",
		composer: 'KuroZen',
		videoId: 'ivwG1Q6-Xnc',
		cover: COVER_3,
	},
	{
		id: 'where-the-woods-remember',
		title: 'Where the Woods Remember',
		composer: 'KuroZen',
		videoId: 't0yikZjlJ9s',
		cover: COVER_3,
	},
	{
		id: 'where-the-woods-remember-ambience',
		title: 'Where the Woods Remember (with ambience)',
		composer: 'KuroZen',
		videoId: 'HbsTE6XJt0s',
		cover: COVER_3,
	},
	{
		id: 'the-man-beyond-the-mist',
		title: 'The Man Beyond the Mist',
		composer: 'KuroZen',
		videoId: 'xNtvMEOi-zo',
		cover: COVER_3,
	},
	{
		id: 'memories-fragmented',
		title: 'Memories (fragmented ver.)',
		composer: 'Jack0x01',
		videoId: '7o2XH7qZKT0',
		cover: COVER_3,
	},
	{
		id: 'even-two-notes-can-say-goodbye',
		title: 'Even Two Notes Can Say Goodbye',
		composer: 'KuroZen',
		videoId: 'KcJPHy2syjo',
		cover: COVER_3,
	},
	{
		id: 'until-we-meet-in-another-memory',
		title: 'Until We Meet in Another Memory',
		composer: 'KuroZen',
		videoId: 'zgtidtg11EI',
		cover: COVER_3,
	},

	// Thumbnail 4
	{
		id: 'the-escape',
		title: 'The Escape',
		composer: 'KuroZen',
		videoId: 'qYZMrePSxZo',
		cover: COVER_4,
	},
	{
		id: 'pursuit',
		title: 'Pursuit',
		composer: 'KuroZen',
		videoId: 'SX3WUJ6gUz4',
		cover: COVER_4,
	},
	{
		id: 'feint',
		title: 'Feint',
		composer: 'KuroZen',
		videoId: 'lcdKOZ7a8AQ',
		cover: COVER_4,
	},
	{
		id: 'catastrophe',
		title: 'Catastrophe',
		composer: 'KuroZen',
		videoId: 'loNeq2q9vZc',
		cover: COVER_4,
	},
	{
		id: 'judgement',
		title: 'Judgement',
		composer: 'KuroZen',
		videoId: 'BkItsMN5gIU',
		cover: COVER_4,
	},
	{
		id: 'trigger',
		title: 'Trigger',
		composer: 'KuroZen',
		videoId: 'DxQuXNRokK0',
		cover: COVER_4,
	},
];
