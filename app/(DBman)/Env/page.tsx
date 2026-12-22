'use client';
import React, { useEffect, useState } from 'react';
import DataView from '../_components/dataView';
import { getList } from '@/lib/api_wrap/configAPI';
import { useGlobal } from '@/app/GlobalState';
import headerStyles from '@/styles/headerStyles.module.css';
import { FormContextProvider } from '../_components/forms/formContext';
const Schemelist = () => {
	const { pollingError, setPollingError, currentWS } = useGlobal();
	const [data, setData] = useState([]);
	const [loading, setLoading] = useState(true);
	const fetchView = async () => {
		setPollingError(null);
		try {
			const result = await getList('Scheme'); //It should be scheme bc river api calls it that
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
	}, []);
	if (loading) return <p className={headerStyles.warning}>Загрузка...</p>;
	if (pollingError)
		return (
			<p className={headerStyles.warning}>Ошибка: {pollingError.message}</p>
		);
	return (
		<div>
			<h1 className={headerStyles.h1}>Список рабочих пространств:</h1>
			<FormContextProvider
				defaultPrototype={{}}
				afterSubmit={fetchView}
				currentWS={currentWS}
			>
				<DataView
					data={data}
					kind="Env"
					label="рабочие пространства"
				></DataView>
			</FormContextProvider>
		</div>
	);
};

export default Schemelist;
