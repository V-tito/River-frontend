'use client';
import React from 'react';
import { useGlobal } from '@/app/GlobalState';
import headerStyles from '@/styles/headerStyles.module.css';
import CPeditor from './_components/editingMode/CPeditor';
const CP = () => {
	const { currentWS, setPollingError } = useGlobal();
	console.debug('cws in cp', currentWS);
	if (!currentWS?.name) return;
	return (
		<div>
			<h1 className={headerStyles.sectionHeader}>
				Редактировать панели управления:
			</h1>
			<CPeditor envName={currentWS.name} setPollingError={setPollingError} />
		</div>
	);
};

export default CP;
