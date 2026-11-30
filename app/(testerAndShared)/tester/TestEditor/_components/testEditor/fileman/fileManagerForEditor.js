import React, { useState } from 'react';
import SaveFromEditorToServerModal from './saveFromEditorToServerModal';
import OpenLocalFileModal from '@/app/_components/fsControls/openLocalFileModal';
import FileChooser from './fileChooserForEditor';
import DownloadButton from '@/app/_components/fsControls/downloadButton';
import styles from '../editorButtonGroup.module.css';
import { Upload } from '@deemlol/next-icons';
import PropTypes from 'prop-types';
/**
 * displays tools for dealing with files in context of editing test scenarios.
 * @param {*} param0
 */
const FileManager = ({
	currentTabId,
	tabs,
	addTab,
	renameTab,
	resetTabContent,
	envName,
}) => {
	const [readerError, setReaderError] = useState(null);
	const handleFileRead = (event, file) => {
		if (!file) return;
		const reader = new FileReader();
		reader.onload = async e => {
			try {
				const content = e.target.result;
				const newTabId = await addTab();
				if ('name' in file) renameTab(newTabId, file.name);
				resetTabContent(JSON.parse(content), newTabId);
				setReaderError(null);
			} catch (err) {
				setReaderError(err);
				resetTabContent([]);
			}
		};
		reader.onerror = () => {
			setReaderError(new Error('Не удалось прочитать файл'));
		};
		reader.readAsText(file);
	};
	return (
		<div className={styles.buttons}>
			<OpenLocalFileModal
				uploadAction={handleFileRead}
				uploadError={readerError}
				closeAfter={true}
			></OpenLocalFileModal>
			<SaveFromEditorToServerModal
				formData={currentTabId ? tabs[currentTabId].content : []}
				initName={currentTabId ? tabs[currentTabId].name : ''}
				envName={envName}
			></SaveFromEditorToServerModal>
			<DownloadButton
				formData={currentTabId ? tabs[currentTabId].content : []}
				initName={currentTabId && tabs[currentTabId].name}
				label={<Upload />}
				title="Экспорт скрипта"
			/>
			<FileChooser
				envName={envName}
				category="tests"
				openFile={addTab}
			></FileChooser>
		</div>
	);
};

export default FileManager;
