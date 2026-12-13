import type { LocalizedText } from '../i18n/ui';

export type TeamId = 'folk' | 'guardians' | 'seekers';

export interface Team {
	id: TeamId;
	name: LocalizedText;
	order: number;
}

/**
 * Display order maps to the 3-circle constellation slots on desktop:
 * 1 (top-right): The Inn Folk / Warga Penginapan
 * 2 (middle-left): The Guardians / Para Penjaga
 * 3 (bottom-right): The Real Yuura Seekers / Pencari Yuura Asli
 */
export const teams: Team[] = [
	{
		id: 'folk',
		name: {
			id: 'Warga Penginapan',
			en: 'The Inn Folk',
		},
		order: 1,
	},
	{
		id: 'guardians',
		name: {
			id: 'Para Penjaga',
			en: 'The Guardians',
		},
		order: 2,
	},
	{
		id: 'seekers',
		name: {
			id: 'Pencari Yuura Asli',
			en: 'The Real Yuura Seekers',
		},
		order: 3,
	},
].sort((a, b) => a.order - b.order);
