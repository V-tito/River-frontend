//lib tools
import React, { useState, useEffect, useRef, useContext } from 'react';
//styles
import styles from './testEditor.module.css';
//components
import FileManager from './fileman/fileManagerForEditor';
import ExecCurrentButtons from './execCurrentButtons';
import SortableBarEditor from './commandBarUI/sortableBarEditor';
import TabsFrame from './tabsFrame/tabsFrame';
//hooks
import { useGlobal } from '@/app/GlobalState';
import { useTabManager } from '@/lib/hooks/editorTabHooks/useTabManager';
import { useExecutionHook } from '@/lib/hooks/editorTabHooks/useExecutionHook';
import { addErrorId } from '@/lib/hooks/editorTabHooks/utils';
import { EditBlockProvider } from './contexts/editBlockContext';
import { EnvProvider } from './contexts/envContext';
import { ErrorIDsProvider } from './contexts/errorIDsContext';
import { CurrentCommandProvider } from './contexts/currentCommandContext';
/**
 * sort of aggregate view for editing test scenarios. good luck making it less cumbersome
 * @param {*} param0 pass {envName}
 */
const TestEditor = ({ envName, appendToLog }) => {
	const [execBlock, setExecBlock] = useState(false);
	const { setPollingError, envOn } = useGlobal();
	useEffect(() => {
		setExecBlock(!envOn);
	}, [envOn]);
	/**
	 * @todo make context for tabmanager so it's not as cumbersome?
	 * @todo separate saveable tabs content and tabs render/exec metadata (err ids, executed command etc)?
	 */
	const {
		currentTabId,
		setCurrentTabId,
		tabs,
		setTabs,
		addTab,
		deleteTab,
		renameTab,
		initTabs,
		resetTabContent,
		updateTabContent,
		setCurrentCommand,
		toggleBeingExec,
		setTabErrorIDs,
	} = useTabManager(envName);
	console.info('mounted Editor component');
	const errads = (tabId, errorId) => addErrorId(setTabs, tabId, errorId);
	const { executeTabScript, abortControllers } = useExecutionHook(
		setCurrentCommand,
		toggleBeingExec,
		errads,
		appendToLog
	);
	const setCurrentTabErrorIDs = updater =>
		setTabErrorIDs(currentTabId, updater);
	const [loading, setLoading] = useState(true);
	//load data on enter
	const hasInitialized = useRef(false);

	useEffect(() => {
		const init = async () => {
			if (!hasInitialized.current) {
				try {
					const promise = initTabs();
					setLoading(false);
					hasInitialized.current = true;
					const errors = await promise;
					if (errors != undefined)
						if (errors?.length > 0)
							setPollingError({
								message: errors.reduce((acc, item) => {
									return acc + '\n' + item;
								}, ''),
							});
				} catch (err) {
					setPollingError(err);
				}
			}
		};
		init();
	}, []);

	useEffect(() => {
		if (typeof window === 'undefined') return;
		addEventListener('pagehide', () => {
			Object.keys(abortControllers.current).map(id => {
				abortControllers.current[id].abort();
			});
		});
	}, []);
	/**for execAll buttons in tabHeaders. i guess, i aim to separate execution matters
	 * vs rendering matters vs file structure in tabs,
	 * after initially writing them to be terribly strongly tied.*/
	const runAll = async e => {
		setExecBlock(true);
		const all = Object.keys(tabs).map(
			async tabID =>
				await executeTabScript(tabID, tabs[tabID].name, tabs[tabID].content)
		);
		await Promise.all(all);
		setExecBlock(false);
	};
	const stopAll = e => {
		Object.keys(abortControllers.current).map(id => {
			abortControllers.current[id].abort();
		});
	};
	if (loading) return <p>Загрузка...</p>;
	return (
		<div className="flex flex-col w-full">
			<TabsFrame
				execBlock={execBlock}
				runAll={runAll}
				stopAll={stopAll}
				tabs={tabs}
				currentTabId={currentTabId}
				setCurrentTabId={setCurrentTabId}
				deleteTab={deleteTab}
				addTab={addTab}
			>
				<ErrorIDsProvider
					errorIDs={currentTabId ? tabs[currentTabId].errorIDs : []}
					setErrorIDs={setCurrentTabErrorIDs}
				>
					<EnvProvider envName={envName}>
						<EditBlockProvider
							blockEditing={
								currentTabId ? tabs[currentTabId].isBeingExecuted : false
							}
						>
							<CurrentCommandProvider
								current={tabs?.[currentTabId]?.commandInExecution ?? -1}
							>
								<SortableBarEditor
									script={currentTabId ? tabs[currentTabId].content : []}
									setScript={updateTabContent}
									setErrorIDs={setCurrentTabErrorIDs}
									setError={setPollingError}
									envName={envName}
								/>
							</CurrentCommandProvider>
						</EditBlockProvider>
					</EnvProvider>
				</ErrorIDsProvider>
			</TabsFrame>
			<div className={styles.buttonGroups}>
				<ExecCurrentButtons
					executeTabScript={executeTabScript}
					envName={envName}
					tabs={tabs}
					currentTabId={currentTabId}
					setPollingError={setPollingError}
					execBlock={execBlock}
					setExecBlock={setExecBlock}
					abortControllers={abortControllers}
				/>
				<FileManager
					currentTabId={currentTabId}
					tabs={tabs}
					addTab={addTab}
					renameTab={renameTab}
					resetTabContent={resetTabContent}
					envName={envName}
				></FileManager>
			</div>
		</div>
	);
};
export default TestEditor;
