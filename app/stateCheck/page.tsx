'use client';
import { useEffect, useState } from 'react';
import IndicatorsTable from './_components/indicatorsTable';
import { useGlobal } from '../GlobalState';
import headerStyles from '@/styles/headerStyles.module.css';
import React from 'react';
import { getList } from '@/lib/api_wrap/configAPI';
import StateTable from './_components/signalTables';
import StateGrid from './_components/stateGrid';
interface MyDataType {
	id: number;
	name: string;
}
interface DynamicRecord {
	[key: string]: {} | [];
}

const StateCheck = () => {
	const { currentWS, setPollingError } = useGlobal();
	const [boardData, setBoardData] = useState([]);
	const [sul, setSul] = useState([]);
	const [signalData, setSignalData] = useState<DynamicRecord>({});
	const [groups, setGroups] = useState<[MyDataType] | []>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<Error | null>(null);
	useEffect(() => {
		const fetchBoards = async () => {
			const result = await getList('TestBoard', currentWS.name);
			setBoardData(result);
		};
		const fetchSul = async () => {
			const result = await getList('Sul', currentWS.name);
			setSul(result);
		};

		const fetchSigs = async () => {
			const response = await fetch(
				`/api/getSignalTables/${currentWS.name}?sortedSignals=true`
			);
			const conf = await response.json();
			if (!response.ok) {
				throw new Error(`Ошибка сети ${response.status}`);
			}
			const sulResponse = await fetch(
				`/api/getSignalTables/${currentWS.name}?sul=true`
			);
			const sulConf = await sulResponse.json();
			if (!response.ok) {
				throw new Error(`Ошибка сети ${response.status}`);
			}
			const tempGroups = conf.groups;
			const tempData = conf.data;
			if (sulConf.data != undefined) {
				const tempData2 = tempGroups.reduce(
					(acc: DynamicRecord, group: MyDataType) => {
						return {
							...acc,
							[group.name]: {
								...acc[group.name],
								sulSigs: sulConf.data[group.name],
							},
						};
					},
					tempData
				);
				setSignalData(tempData2);
			} else {
				setSignalData(tempData);
			}
			setGroups(conf.groups);
		};
		const fetchAll = async () => {
			try {
				await fetchBoards();
				await fetchSul();
				await fetchSigs();
			} catch (err: unknown) {
				if (err instanceof Error) {
					setError(err);
					setPollingError(err);
				}
			} finally {
				setLoading(false);
			}
		};
		fetchAll();
	}, [currentWS]);

	if (loading) return <p className={headerStyles.warning}>Загрузка...</p>;
	if (error) return <p className={headerStyles.warning}>{error.message}</p>;
	return (
		<StateGrid>
			<div className="flex flex-col">
				<h1 className={headerStyles.h1}>
					Состояние тестовых плат рабочего пространства {currentWS.name}:
				</h1>
				<IndicatorsTable data={boardData} board />
				<h1 className={headerStyles.h1}>
					Состояние СУЛ рабочего пространства {currentWS.name}:
				</h1>
				<IndicatorsTable data={sul ?? []} board sul />
			</div>
			<div className="flex flex-col">
				{groups.map(group => (
					<StateTable data={signalData[group.name]} group={group.name} />
				))}
			</div>
		</StateGrid>
	);
};
export default StateCheck;
