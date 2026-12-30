import { CP, CPentry, CPstyle, EntryStyle } from '@/lib/interfaces/CPtypes';

export type CPEntryData = Omit<CPentry, 'style'> & { valid?: boolean };

export interface CPData {
	name: string;
	content: CPEntryData[];
	isSaved: boolean;
}

export interface CPStyles {
	panel?: CPstyle | undefined;
	entries: Record<string, EntryStyle>;
}

export type CPStylesState = Record<string, CPStyles>;

// This adapter is for existing UI callers; managers and persistence keep styles separate.
export function combineCP(data: CPData, styles?: CPStyles): CP {
	return {
		name: data.name,
		isSaved: data.isSaved,
		style: styles?.panel,
		content: data.content.map(entry => ({
			...entry,
			style: styles?.entries[entry.id],
		})) as CP['content'],
	};
}
