'use client';
//import //logger from "../..///logger";
import React, { useEffect, useState } from 'react';
import DataView from '../_components/dataView';
import { useGlobal } from '@/app/GlobalState';
import headerStyles from '@/styles/headerStyles.module.css';
import FoldableHeader from './_components/foldableHeader';
import { fetchGroupsAndBoards } from '@/lib/api_wrap/dataProcessingHelpers/getHelpers';
import FormContextProvider from '../_components/forms/formContext';
import preprocessPrototype from './_utils/preprocessPrototype';
interface MyDataType {
	id: number;
	name: string;
}
interface DynamicRecord {
	[key: string]: [];
}
interface StateRecord {
	[key: string]: boolean;
}
const SignalList = () => {
	const { currentWS, pollingError, setPollingError } = useGlobal();
	const [data, setData] = useState<DynamicRecord>({});
	const [sulData, setSulData] = useState<DynamicRecord>({});
	const [groups, setGroups] = useState<[MyDataType] | []>([]);
	const [loading, setLoading] = useState(true);
	const [formLoading, setFormLoading] = useState(true);
	const [formNames, setFormnames] = useState({});
	const fetchData = async () => {
		setPollingError(null);
		try {
			const response = await fetch(`/api/getSignalTables/${currentWS.name}`);
			const conf = await response.json();
			if (!response.ok) {
				throw new Error(`Ошибка сети ${response.status}`);
			}
			setData(conf.data);
			setGroups(conf.groups);
		} catch (err: unknown) {
			if (err instanceof Error) {
				setPollingError(err);
			}
		}
	};
	const fetchSulData = async () => {
		try {
			const response = await fetch(
				`/api/getSignalTables/${currentWS.name}?sul=true`
			);
			const conf = await response.json();
			if (!response.ok) {
				throw new Error(`Ошибка сети ${response.status}`);
			}
			setSulData(conf.data);
		} catch (err: unknown) {
			if (err instanceof Error) {
				setPollingError(err);
			}
		}
	};
	const fetchFormParentLists = async () => {
		try {
			setFormLoading(true);
			console.debug('fetching formnames');
			const data = await fetchGroupsAndBoards(currentWS.name);
			setFormnames({
				//TODO make an interface for it
				parentGroup: Object.keys(data.groups),
				testBoard: Object.keys(data.boards),
				parentSul: data.sul ? Object.keys(data.sul) : [],
			});
			console.debug('fetched formnames', formNames);
		} catch (err) {
			setPollingError(err);
		} finally {
			setFormLoading(false);
		}
	};
	const fetchView = async () => {
		setLoading(true);

		await fetchData();
		await fetchSulData();
		setLoading(false);
	};
	useEffect(() => {
		fetchView();
		fetchFormParentLists();
	}, []);

	if (loading || formLoading)
		return <p className={headerStyles.warning}>Загрузка...</p>;
	return (
		<>
			{groups.length > 0 &&
				groups.map(group => (
					<div key={group.id} className="w-full h-min">
						<FoldableHeader label={group.name}>
							<FoldableHeader label="Тестовые платы" lvl={2}>
								{data[group.name] ? (
									<FormContextProvider
										defaultPrototype={{ parentGroup: { name: group.name } }}
										afterSubmit={fetchView}
										parentNames={formNames}
										preprocessPrototype={preprocessPrototype}
										currentWS={currentWS}
									>
										<DataView
											data={data[group.name]}
											kind="Signal"
											label={`сигналы группы ${group.name}`}
										/>
									</FormContextProvider>
								) : (
									pollingError && (
										<p className={headerStyles.warning}>
											Ошибка: {pollingError.message}
										</p>
									)
								)}
							</FoldableHeader>

							<FoldableHeader label="Протокол" lvl="2">
								{sulData[group.name] ? (
									<FormContextProvider
										defaultPrototype={{ parentGroup: { name: group.name } }}
										afterSubmit={fetchView}
										parentNames={formNames}
										preprocessPrototype={preprocessPrototype}
										currentWS={currentWS}
									>
										<DataView
											data={sulData[group.name]}
											kind="SulSignal"
											label={`сигналы СУЛ группы ${group.name}`}
											prototype={{ parentGroup: { name: group.name } }}
										/>
									</FormContextProvider>
								) : (
									pollingError && (
										<p className={headerStyles.warning}>
											Ошибка: {pollingError.message}
										</p>
									)
								)}
							</FoldableHeader>
						</FoldableHeader>
					</div>
				))}
		</>
	);
};

export default SignalList;
