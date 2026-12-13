import type { LocalizedText } from '../i18n/ui';

export interface StaffEntry {
	role: LocalizedText;
	members: string[];
	/** Set true to span the full card width for larger teams or headliner credits. */
	wide?: boolean;
	/** Optional small sub-note directly beneath the names. */
	note?: LocalizedText;
}

export interface CastEntry {
	character: string;
	va: string;
}

/**
 * Condensed MAIN STAFF roster derived from assets/credits.txt.
 */
export const staffEntries: StaffEntry[] = [
	// Row 1: Direction & Production
	{
		role: { id: 'Project Lead', en: 'Project Lead' },
		members: ['Koto Shirabe / Ibe'],
	},
	{
		role: { id: 'Project Coordinator', en: 'Project Coordinator' },
		members: ['Nicholas Lim'],
	},
	{
		role: { id: 'Game Director', en: 'Game Director' },
		members: ['Risol'],
	},

	// Row 2: Writing & Design
	{
		role: { id: 'Scenario Writer', en: 'Scenario Writer' },
		members: ['Haruto'],
	},
	{
		role: { id: 'Screenwriter & VA Director', en: 'Screenwriter & VA Director' },
		members: ['Mirai Nisei / Cyber'],
	},
	{
		role: { id: 'Game Designer', en: 'Game Designer' },
		members: ['Josua'],
	},

	// Wide row: Story Editors
	{
		role: { id: 'Story Editor', en: 'Story Editor' },
		members: ['Arzi', 'Risol', 'Josua', 'Ibe'],
		wide: true,
	},

	// Row 3: Art Leads, BG & UI/VFX
	{
		role: { id: 'Lead Artist', en: 'Lead Artist' },
		members: ['Tarochips'],
	},
	{
		role: { id: 'Background Source', en: 'Background Source' },
		members: ['Eggy Hakase'],
	},
	{
		role: { id: 'UI & VFX', en: 'UI & VFX' },
		members: ['LarkMeto', 'Josua'],
	},

	// Wide row: Deduplicated CG, Sprite & Asset Art team
	{
		role: { id: 'CG, Sprite & Asset Art', en: 'CG, Sprite & Asset Art' },
		members: [
			'Niver',
			'Giri',
			'Gadjeman',
			'Tofu',
			'Stephen Markson',
			'Tarochips',
			'Bli Ari',
			'LarkMeto',
		],
		wide: true,
	},

	// Row 4: Music & Audio
	{
		role: { id: 'Music', en: 'Music' },
		members: ['Kurozen', 'Jack'],
	},
	{
		role: { id: 'Sound Design', en: 'Sound Design' },
		members: ['Lafi'],
	},
	{
		role: { id: 'Sound Engineering', en: 'Sound Engineering' },
		members: ['Jack', 'YC', 'Nett'],
	},

	// Row 5: Programming, Support & Release
	{
		role: { id: 'Programming', en: 'Programming' },
		members: ['Hiko', 'Nanafi', 'Josua'],
	},
	{
		role: { id: 'Asset & Tech Support', en: 'Asset & Tech Support' },
		members: ['Yudes', 'Nepgust', 'Zeita'],
	},
	{
		role: { id: 'Playtesting & Publishing', en: 'Playtesting & Publishing' },
		members: ['Yudes', 'Tarochips', 'Nanafi', 'SanataTri'],
	},
];

export const castEntries: CastEntry[] = [
	{ character: 'Yuuraid', va: 'Risol' },
	{ character: 'Aergia', va: 'Aergia' },
	{ character: 'Akasyah', va: 'Akasyah' },
	{ character: 'Axiaregis', va: 'Axiaregis' },
	{ character: 'Dawam', va: 'Dawam' },
	{ character: 'Dityo', va: 'Dityo' },
	{ character: 'Rian', va: 'Rian' },
	{ character: 'Seiya', va: 'Seiya' },
	{ character: 'Shark', va: 'Shark' },
	{ character: 'Haruto', va: 'Haruto' },
	{ character: 'Taro', va: 'Tarochips' },
];

export const specialThanks: string[] = [
	'Yuuraid',
	'Udi Dolken',
	'Step',
	'Livium',
	'Penjara Livium',
	'Yuura Yozakura',
];
