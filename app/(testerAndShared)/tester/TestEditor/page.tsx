'use client';

import React from 'react';
import TestUI from './_components/testUI';
import { useGlobal } from '../../../GlobalState';

const TesterPage = () => {
	const { currentWS } = useGlobal();
	console.info('entered TestEditor page');
	return <TestUI envName={currentWS.name}></TestUI>;
};
export default TesterPage;
