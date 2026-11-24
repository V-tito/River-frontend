'use client';
import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import styles from './testUI.module.css';
import { MouseProvider } from './mouseContext';
const TestUI = ({ envName }) => {
	const [isClient, setIsClient] = useState(false);
	useEffect(() => {
		setIsClient(true);
	}, []);
	if (!isClient) return <p>Загрузка...</p>;
	const [isHovered, setIsHovered] = useState();
	const [commandInExecution, setCommandInExecution] = useState(-1);
	const { log, appendResultToLog, stringifyResult } = useTesterLog();
	return (
		<div className={styles.main}>
			<MouseProvider
				isHovered={isHovered}
				setIsHovered={setIsHovered}
				commandInExecution={commandInExecution}
				setCommandInExecution={setCommandInExecution}
			>
				<div className={styles.workbench}>
					<CPview envName={envName} writeLog={appendResultToLog}></CPview>
					<TestEditor envName={envName} appendToLog={appendResultToLog} />
				</div>
				<LogView
					className={styles.results}
					results={log ?? []}
					formatter={stringifyResult}
				></LogView>
			</MouseProvider>
		</div>
	);
};
TestUI.propTypes = {
	envName: PropTypes.shape({ name: PropTypes.string }),
};
export default TestUI;
