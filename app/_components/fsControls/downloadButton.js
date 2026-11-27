import React, { useState, useEffect, useRef } from 'react';
import InlineModal from '../inlineModal';
import PropTypes from 'prop-types';
import inputStyles from '@/styles/inputStyles.module.css';
import exportBlob from '@/lib/exportBlob';
import PopupControlled from '../popups/popupControlled';
import FlexMenuButton from '../buttons/flexMenuButton';
/**
 * Is used to wrap passed data (or data fetched with passed async function) in a blob and download it through browser. As the stand runs on one pc with no net, one true use-case is generating a config file for the current environment.
 * @param {*} param0 has fields:
 * - **formData** OR **fetchFormData** - data to be downloaded or an async **argument-less** function returning that data. if *formData* is specified, the component will use it rather than try fetching.
 * - **label** - the label of button and header of the specify-name dialogue window it opens
 * - **title** - button title, displayed on mouse hover
 * - **initName** - initial filename to be displayed in dialogue window
 * - **typ** - type of data (business logic), used solely for name generation when initname is not specified
 * @returns a button, opening a specify-name popup, in which the saving is done.
 */
export default function DownloadButton({
	formData = null,
	initName = null,
	label = 'Сохранить',
	title = 'Сохранить',
	fetchFormData = null,
	typ = 'smth',
}) {
	const newCounter = useRef(0);
	console.debug('initname in sfvl', initName);
	const genFname = () => {
		const res = initName
			? initName.endsWith('.json') || initName.endsWith('.xml')
				? initName
				: initName + '.json'
			: `new-${typ}-${newCounter.current}.json`;
		newCounter.current = newCounter.current + 1;
		return res;
	};
	const [filename, setFilename] = useState(genFname());
	const [open, setOpen] = useState(false);

	//useEffect(() => {
	//	setFilename(genFname());
	//}, []);

	const [error, setError] = useState(null);
	const save = async () => {
		try {
			if (formData) exportBlob(formData, filename);
			else if (fetchFormData) {
				const res = await fetchFormData();
				exportBlob(res, filename);
			} else throw new Error('Нет данных');
		} catch (err) {
			if (err instanceof Error) {
				setError(err);
			}
		}
	};

	const handleFilenameChange = e => {
		if (e.target.value) {
			if (
				!(e.target.value.endsWith('.json') || e.target.value.endsWith('.xml'))
			) {
				setFilename(`${e.target.value}.json`);
			} else {
				setFilename(e.target.value);
			}
		}
	};

	return (
		<>
			<FlexMenuButton
				buttonTitle={title}
				buttonLabel={label}
				onClick={() => setOpen(true)}
			/>

			<PopupControlled open={open} setOpen={setOpen} label={label}>
				<input
					className={inputStyles.input}
					type="text"
					placeholder="Имя с расширением .json или без расширения"
					onChange={handleFilenameChange}
				/>
				{filename && <p>Текущее имя: {filename}</p>}
				<FlexMenuButton
					buttonLabel="Сохранить"
					onClick={async () => {
						await save();
						close();
					}}
				/>
				<InlineModal state={error}>
					{error?.message ?? 'Неизвестная ошибка'}
				</InlineModal>
			</PopupControlled>
		</>
	);
}
DownloadButton.propTypes = {
	initName: PropTypes.string,
	scheme: PropTypes.shape({ id: PropTypes.number }),
	formData: PropTypes.array,
};
