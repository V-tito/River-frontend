import { PlayCircle, StopCircle } from '@deemlol/next-icons';
import buttonStyles from '@/styles/buttonStyles.module.css';
import styles from './editorButtonGroup.module.css';
import React from 'react';
function ExecCurrentButtons({
	setExecBlock,
	executeTabScript,
	currentTabId,
	tabs,
	setPollingError,
	execBlock,
	abortControllers,
}) {
	console.debug('abortControllers in current');
	return (
		<div className={styles.buttons}>
			<button
				onClick={async e => {
					try {
						setExecBlock(true);
						await executeTabScript(
							currentTabId,
							tabs[currentTabId].name,
							tabs[currentTabId].content
						);
					} catch (err) {
						setPollingError(err);
					} finally {
						setExecBlock(false);
					}
				}}
				className={`${buttonStyles.button} ${buttonStyles.buttonFlex} ${buttonStyles.menuButton}`}
				disabled={execBlock} //|| hasEmpty(tabs[currentTabId])
				title="Выполнить текущий скрипт"
			>
				<PlayCircle />
			</button>
			<button
				className={`${buttonStyles.button} ${buttonStyles.buttonFlex} ${buttonStyles.menuButton}`}
				onClick={e => {
					abortControllers.current[currentTabId].abort();
				}}
				title="Остановить"
			>
				<StopCircle />
			</button>
		</div>
	);
}

export default ExecCurrentButtons;
