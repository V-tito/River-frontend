import { useCallback, useMemo } from 'react';
import {
	deleteFile,
	getCP,
	getCPlist,
	postCP,
	renameFile,
} from '@/lib/api_wrap/testerFilesAPI/fileAPI';
import { entryGen } from '@/lib/interfaces/CPtypes';
import { makeCPPartsFromContents } from '../useCPmanager/helpers';
import { CPData, CPStyles, CPStylesState } from './types';

export interface CPFileAdapter {
	list(envName: string): Promise<Array<{ name: string }>>;
	read(envName: string, filename: string): Promise<unknown>;
	write(envName: string, filename: string, content: Blob): Promise<unknown>;
	remove(envName: string, filename: string): Promise<unknown>;
	rename(envName: string, oldName: string, newName: string): Promise<unknown>;
}

const defaultAdapter: CPFileAdapter = {
	list: getCPlist,
	read: getCP,
	write: postCP,
	remove: (envName, filename) => deleteFile('CPs', envName, filename),
	rename: (envName, oldName, newName) =>
		renameFile('CPs', envName, oldName, newName),
};

export const getCPStyleFilename = (name: string) =>
	`${name.endsWith('.json') ? name.slice(0, -5) : name}_style.json`;

function makeJsonBlob(value: unknown) {
	return new Blob([JSON.stringify(value)], { type: 'text/json' });
}

export function useCPFileManager(
	envName: string,
	adapter: CPFileAdapter = defaultAdapter
) {
	const load = useCallback(async () => {
		let files: Array<{ name: string }>;
		try {
			files = await adapter.list(envName);
		} catch (error) {
			console.debug('err getting CP file list', error);
			return { CPs: {}, styles: {} } as {
				CPs: Record<string, CPData>;
				styles: CPStylesState;
			};
		}
		const cpFiles = files.filter(
			file =>file.name.endsWith('.json') &&!file.name.endsWith('_style.json')
		);
		const fileNames = new Set(files.map(file => file.name));
		const CPs: Record<string, CPData> = {};
		const styles: CPStylesState = {};

		await Promise.all(
			cpFiles.map(async file => {
				try {
					const contents = await adapter.read(envName, file.name);
					const cpContents = contents as {
						content?: Array<entryGen>;
						style?: CPStyles['panel'];
					};
					// Keep fetched entry fields and visual styles in separate state records.
					const parts = makeCPPartsFromContents(
						file.name,
						cpContents?.content ?? (contents as Array<entryGen>),
						cpContents?.style //for backwards compatibility 
						//TODO: remove this a version or two after 1.4.6
					);
					CPs[file.name] = parts.CPs;
					styles[file.name] = parts.styles;

					const styleFilename = getCPStyleFilename(file.name);
					if (fileNames.has(styleFilename)) {
						const savedStyles = (await adapter.read(
							envName,
							styleFilename
						)) as CPStyles;
						styles[file.name] = {
							panel: savedStyles?.panel ?? parts.styles.panel,
							entries: {
								...parts.styles.entries,
								...savedStyles?.entries,
							},
						};
					}
				} catch (error) {
					console.debug('error loading CP file', file.name, error);
				}
			})
		);
		return { CPs, styles };
	}, [adapter, envName]);

	const save = useCallback(
		(name: string, CPs: CPData, styles: CPStyles) => {
			return Promise.all([
				adapter.write(envName, name, makeJsonBlob({ content: CPs.content })),
				adapter.write(
					envName,
					getCPStyleFilename(name),
					makeJsonBlob(styles)
				),
			]);
		},
		[adapter, envName]
	);

	const remove = useCallback(
		async (name: string) => {
			const styleFilename = getCPStyleFilename(name);
			await adapter.remove(envName, name);
			await adapter.remove(envName, styleFilename);
		},
		[adapter, envName]
	);

	const rename = useCallback(
		async (oldName: string, newName: string) => {
			await adapter.rename(envName, oldName, newName);
			const oldStyleFilename = getCPStyleFilename(oldName);
				await adapter.rename(
					envName,
					oldStyleFilename,
					getCPStyleFilename(newName)
				);
		},
		[adapter, envName]
	);

	return useMemo(
		() => ({ load, save, remove, rename }),
		[load, remove, rename, save]
	);
}
