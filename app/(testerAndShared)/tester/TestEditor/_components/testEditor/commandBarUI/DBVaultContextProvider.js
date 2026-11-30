'use client';
import PropTypes from 'prop-types';
import { getTestList } from 'TesterFilesAPI';
import React, { createContext, useEffect, useState } from 'react';

export const DBVaultContext = createContext();

import { useGlobal } from '@/app/GlobalState';
const DBVaultContextProvider = ({ setError, children }) => {
	const { currentWS } = useGlobal();
	const envName = currentWS.name;
	const [files, setFiles] = useState([]);
	const [sigsByGroup, setSigs] = useState({});
	const [inputsByBoard, setInputs] = useState({});
	const [loading, setLoading] = useState(true);

	console.info(
		'mounted BarEditor component (answers for providing lists of groups and signals'
	);
	useEffect(() => {
		const fetchSigs = async () => {
			try {
				const response = await fetch(
					`/api/getSignalsForTests/${envName}?sortedSignals=true`
				);
				if (!response.ok) {
					throw new Error(`Ошибка сети ${response.status}`);
				}
				const conf = await response.json();
				const sulResponse = await fetch(
					`/api/getSignalTables/${envName}?sul=true`
				);
				const sulConf = await sulResponse.json();
				if (!response.ok) {
					throw new Error(`Ошибка сети ${response.status}`);
				}
				const tempGroups = conf.byGroup.groups;
				const tempData = conf.byGroup.data;
				const tempData2 = tempGroups.reduce((acc, group) => {
					return {
						...acc,
						[group.name]: {
							...acc[group.name],
							sulSigs: sulConf.data[group.name],
						},
					};
				}, tempData);
				setSigs(tempData2);
				setInputs(conf.byBoard);
			} catch (err) {
				if (err instanceof Error) {
					setSigs({});
					setError(err);
				}
			}
		};
		const fetchFiles = async () => {
			try {
				const fileList = getTestList(envName);
				setFiles(fileList);
				return;
			} catch (err) {
				setError(err);
				return;
			}
		};
		const fetchAll = async () => {
			if (envName !== undefined) {
				await fetchFiles();
			}
			await fetchSigs();
			setLoading(false);
		};
		fetchAll();
	}, []);

	if (loading) return <p>Загрузка...</p>;
	return (
		<DBVaultContext.Provider
			value={{
				sigsByGroup,
				inputsByBoard,
				files,
			}}
		>
			{children}
		</DBVaultContext.Provider>
	);
};
DBVaultContextProvider.propTypes = {
	formData: PropTypes.array,
	setFormData: PropTypes.func,
	setError: PropTypes.func,
};

export default DBVaultContextProvider;
