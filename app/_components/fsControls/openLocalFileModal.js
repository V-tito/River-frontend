'use client';
import Modal from '../inlineModal';
import React, { useState } from 'react';
import inputStyles from '@/styles/inputStyles.module.css';
import PropTypes from 'prop-types';
import { Download } from '@deemlol/next-icons';
import FlexMenuButton from '../buttons/flexMenuButton';
import PopupControlled from '../popups/popupControlled';

/**
 * mostly styling-purposed, configurable component for opening and parsing local files.
 * handles display of errors, may display additional children.
 * @param {*} param0 has fields:
 * - **uploadAction** - is performed on hit upload. needs to set uploadEror, if that one's specified, @todo change to just throw so that i can catch here and have less props
- **uploadError**, default - null, upload error for error displaying
- **buttonLabel**, default - download icon from next/icons,
- **title**, default = 'Открыть локальный скрипт',
- **closeAfter**, default = true,
- **reloadOnClose**, default = false, @todo refactor upload actions so that they update info from base in human ways and remove this prop altogether
- **accept**, default = '.json,application/json',
 */
const OpenLocalFileModal = ({
	uploadAction,
	uploadError = null,
	buttonLabel = <Download />,
	title = 'Открыть локальный скрипт',
	closeAfter = true,
	reloadOnClose = false,
	accept = '.json,application/json',
	children,
}) => {
	const [file, setFile] = useState(null);
	const [open, setOpen] = useState(false);
	const handleFileChange = e => {
		setFile(e.target.files[0]);
	};
	return (
		<>
			<FlexMenuButton
				buttonTitle={title}
				buttonLabel={buttonLabel}
				onClick={() => setOpen(true)}
			/>
			<PopupControlled open={open} setOpen={setOpen} label={title}>
				<input
					className={inputStyles.fileInput}
					type="file"
					accept={accept}
					onChange={e => handleFileChange(e)}
				/>
				<FlexMenuButton
					onClick={async e => {
						await uploadAction(e, file);
						if (!uploadError && closeAfter)
							if (reloadOnClose) window.location.reload();
							else setOpen(false);
					}}
					disabled={!file}
					buttonLabel="Загрузить"
				/>
				<Modal state={uploadError}>
					{uploadError?.message ?? 'Неизвестная ошибка'}
				</Modal>
				{children}
			</PopupControlled>
		</>
	);
};

OpenLocalFileModal.propTypes = {
	uploadAction: PropTypes.func,
	uploadError: PropTypes.any,
	label: PropTypes.string,
	children: PropTypes.node,
};
export default OpenLocalFileModal;
