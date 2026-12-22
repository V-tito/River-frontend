import styles from './tabsFrame.module.css';
import TabHeader from './tabHeader';
import AddTabButton from './addTabButton';
import ExecControls from './execControls';
export default function TabsFrame({
	execBlock,
	runAll,
	stopAll,
	tabs,
	currentTabId,
	setCurrentTabId,
	deleteTab,
	addTab,
	children,
}) {
	return (
		<div className={styles.tabs}>
			<div className={styles.tabHeaders}>
				<ExecControls runAll={runAll} stopAll={stopAll} execBlock={execBlock} />
				{Object.keys(tabs).map(
					(
						tabID //TODO make sortable
					) => (
						<TabHeader
							key={tabID}
							id={tabID}
							name={tabs[tabID].name}
							overallCount={Object.keys(tabs).length}
							current={currentTabId}
							setCurrent={setCurrentTabId}
							deleteTab={deleteTab}
						></TabHeader>
					)
				)}
				<AddTabButton addTab={addTab}></AddTabButton>
			</div>
			<div className={styles.tab}>{children}</div>
		</div>
	);
}
