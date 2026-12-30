import { useCallback, useState } from 'react';
import {
	CPstyle,
	Coordinates,
	CoordKeys,
	defaultSide,
	EntryStyle,
	EntryStyleKeys,
	validateCoordinates,
} from '@/lib/interfaces/CPtypes';
import { CPData, CPStyles, CPStylesState } from './types';

type StyleValue =
	| string
	| number
	| Coordinates
	| EntryStyle
	| ((previous: string | number | Coordinates | EntryStyle) => string | number | Coordinates | EntryStyle);

export function useCPStylesManager() {
	const [styles, setStyles] = useState<CPStylesState>({});

	const updateCPStyle = useCallback(
		(attr: string, value: string | number, name: string | undefined) => {
			if (!name) return;
			setStyles(previous => {
				const current = previous[name] ?? { entries: {} };
				return {
					...previous,
					[name]: {
						...current,
						panel: { ...current.panel, [attr]: value } as CPstyle,
					},
				};
			});
		},
		[]
	);

	const updatePanelStyle = useCallback(
		(attr: string, value: string | number, name: string | undefined) => {
			updateCPStyle(attr, value, name);
		},
		[updateCPStyle]
	);

	const updateEntryStyle = useCallback(
		(
			name: string | undefined,
			data: Record<string, CPData>,
			index: number,
			field: string,
			value: StyleValue
		) => {
			if (!name) return;
			const entry = data[name]?.content[index];
			if (!entry) return;
			const currentCPStyles: CPStyles = styles[name] ?? { entries: {} };
			const currentStyle = currentCPStyles.entries[entry.id] ?? {
				icon: 'trigger',
				position: { x: 0, y: 0 },
				width: defaultSide,
				height: defaultSide,
			};
			const positionIsValid = (position: Coordinates) => {
				const panel = currentCPStyles.panel;
				const x =
					position.x + currentStyle.width < (panel?.width ?? Infinity) &&
					position.x > 0
					? position.x
					: currentStyle.position.x;
				const y =
					position.y + currentStyle.height < (panel?.height ?? Infinity) &&
					position.y > 0
					? position.y
					: currentStyle.position.y;
				return { x, y };
			};
			let nextStyle = currentStyle;

			if (field === 'position') {
				let nextPosition: Coordinates | undefined;
				if (validateCoordinates(value)) nextPosition = positionIsValid(value);
				else if (typeof value === 'function') {
					const result = value(currentStyle.position);
					if (validateCoordinates(result))
						nextPosition = positionIsValid(result);
				}
				if (nextPosition)
					nextStyle = { ...currentStyle, position: nextPosition };
			} else if (EntryStyleKeys.has(field)) {
				const previousValue = currentStyle[field as keyof EntryStyle];
				const nextValue =
					typeof value === 'function' && previousValue
						? value(previousValue as string | number | Coordinates)
						: value;
				nextStyle = {
					...currentStyle,
					[field as keyof EntryStyle]: nextValue,
				} as EntryStyle;
			} else if (CoordKeys.has(field)) {
				const other = field === 'x' ? 'y' : 'x';
				const rawValue =
					typeof value === 'function'
						? value(currentStyle.position[field as keyof Coordinates])
						: value;
				if (typeof rawValue === 'number') {
					const candidate: Coordinates =
						field === 'x'
							? { x: rawValue, y: currentStyle.position.y }
							: { x: currentStyle.position.x, y: rawValue };
					nextStyle = {
						...currentStyle,
						position: positionIsValid(candidate),
					};
				}
			}

			setStyles(previous => ({
				...previous,
				[name]: {
					...(previous[name] ?? { entries: {} }),
					entries: {
						...(previous[name]?.entries ?? {}),
						[entry.id]: nextStyle,
					},
				},
			}));
			return nextStyle;
		},
		[styles]
	);

	const setAllStyles = useCallback((next: CPStylesState) => {
		setStyles(next);
	}, []);

	const setEntryStyle = useCallback(
		(name: string, entryId: string, style: EntryStyle) => {
			setStyles(previous => ({
				...previous,
				[name]: {
					...(previous[name] ?? { entries: {} }),
					entries: {
						...(previous[name]?.entries ?? {}),
						[entryId]: style,
					},
				},
			}));
		},
		[]
	);

	const removeEntryStyle = useCallback((name: string, entryId: string) => {
		setStyles(previous => {
			const current = previous[name];
			if (!current) return previous;
			const { [entryId]: _removed, ...entries } = current.entries;
			return { ...previous, [name]: { ...current, entries } };
		});
	}, []);

	return {
		styles,
		setStyles,
		setAllStyles,
		updatePanelStyle,
		updateEntryStyle,
		setEntryStyle,
		removeEntryStyle,
	};
}
