'use client';
import React, { useEffect, useState } from 'react';
import DataView from '../_components/dataView';
import { useGlobal } from '@/app/GlobalState';
import { getList } from '@/lib/api_wrap/configAPI';
import headerStyles from '@/styles/headerStyles.module.css';
import { FormContextProvider } from '../_components/forms/formContext';
import preprocessPrototype from './_utils/preprocessPrototype';
const BoardList = () => {
	const { currentWS, pollingError, setPollingError } = useGlobal();
	const [data, setData] = useState([]);
	const [loading, setLoading] = useState(true);
	const [sul, setSul] = useState();

	const fetchView = async () => {
		setPollingError(null);
		try {
			const result = await getList('TestBoard', currentWS.name);
			const Sul = await getList('Sul', currentWS.name);
			setData(result);
			if (Sul != null) setSul(Sul);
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

	if (loading) return <p>Загрузка...</p>;
	if (pollingError && pollingError != 'ok')
		return <p>Ошибка: {pollingError.message}</p>;
	const defproto = { maxInputs: 32, maxOutputs: 24, protocolVersion: 1 };
	return (
		//
		<div>
			<h1 className={headerStyles.h1}>СУЛ:</h1>
			<FormContextProvider
				defaultPrototype={{}}
				afterSubmit={fetchView}
				currentWS={currentWS}
				preprocessPrototype={preprocessPrototype}
			>
				<DataView
					data={sul == null ? [] : [sul]}
					kind="Sul"
					label="СУЛ"
				></DataView>
			</FormContextProvider>
			<h1 className={headerStyles.h1}>Список тестовых плат:</h1>
			<FormContextProvider
				defaultPrototype={defproto}
				afterSubmit={fetchView}
				currentWS={currentWS}
			>
				<DataView
					data={data}
					kind="TestBoard"
					label="тестовые платы"
				></DataView>
			</FormContextProvider>
		</div>
	);
};

export default BoardList;
