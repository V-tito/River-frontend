import { useCallback, useState } from 'react';
import { CPData, CPEntryData } from './types';

export function useCPEntriesManager() {
	const [data, setData] = useState<Record<string, CPData>>({});
	const updateCPContent = useCallback(
		(
			updater: CPEntryData[] | ((previous: CPEntryData[]) => CPEntryData[]),
			name: string | undefined
		) => {
			if (!name) return;
			setData(previous => {
				const cp = previous[name];
				if (!cp) throw new Error('Несуществующая панель');
				return {
					...previous,
					[name]: {
						...cp,
						content: typeof updater === 'function' ? updater(cp.content) : updater,
						isSaved: false,
					},
				};
			});
		},
		[]
	);

	const insertEntry = useCallback(
		(index: number, entry: CPEntryData, name: string | undefined) => {
			updateCPContent(previous => previous.toSpliced(index, 0, entry), name);
		},
		[updateCPContent]
	);

	const removeEntry = useCallback(
		(index: number, name: string | undefined) => {
			if (!name) return;
			const entryId = data[name]?.content[index]?.id;
			updateCPContent(previous => previous.toSpliced(index, 1), name);
			return entryId;
		},
		[data, updateCPContent]
	);

	const updateEntry = useCallback(
		(index: number, entry: CPEntryData, name: string | undefined) => {
			updateCPContent(previous => previous.toSpliced(index, 1, entry), name);
		},
		[updateCPContent]
	);

	return { data, setData, updateCPContent, insertEntry, removeEntry, updateEntry };
}
