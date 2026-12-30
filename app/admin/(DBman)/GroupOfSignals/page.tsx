'use client';
import React, { useEffect, useState } from 'react';
import DataView from '../_components/dataView';
import { useGlobal } from '@/app/GlobalState';
import { getList } from '@/lib/api_wrap/configAPI';
import headerStyles from '@/styles/headerStyles.module.css';
import { FormContextProvider } from '../_components/forms/formContext';
const GroupList = () => {
	const { currentWS, pollingError, setPollingError } = useGlobal();
	const [data, setData] = useState([]);
	const [loading, setLoading] = useState(true);

	const fetchView = async () => {
		setPollingError(null);
		try {
			const result = await getList('GroupOfSignals', currentWS.name);
			setData(result);
		} catch (err: unknown) {
			if (err instanceof Error) {
				setPollingError(err);
			}
		} finally {
			setLoading(false);
		}
	};
	useEffect(() => {
		fetchView();
	}, [currentWS]);
	if (loading) return <p className={headerStyles.warning}>Загрузка...</p>;
	if (pollingError && pollingError != 'ok' && pollingError != '') {
		return <p className={headerStyles.warning}>Ошибка: {pollingError}</p>;
	}

	return (
		<div>
			<h1 className={headerStyles.h1}>Список групп сигналов:</h1>
			<FormContextProvider
				defaultPrototype={{}}
				afterSubmit={fetchView}
				currentWS={currentWS}
			>
				<DataView
					data={data}
					kind="GroupOfSignals"
					label="группы сигналов"
				></DataView>
			</FormContextProvider>
		</div>
	);
};

export default GroupList;
