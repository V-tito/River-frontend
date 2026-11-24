import styles from './addFromFileForm.module.css';
import headerStyles from '@/styles/headerStyles.module.css';
import React, { useState } from 'react';
import OpenLocalFileModal from '../../../../_components/fsControls/openLocalFileModal';
import {
	getList,
	checkExistence,
	deleteEntity,
} from '@/utils/api_wrap/configAPI';
import { multiplePostPatch } from '@/utils/api_wrap/dataProcessingHelpers/postPatchHelpers';
import DownloadButton from '../../../../_components/fsControls/downloadButton';
import PropTypes from 'prop-types';
import { useGlobal } from '@/app/GlobalState';
import { parseString } from 'xml2js';
/**
 * @description parses an **xml** file, adds entires from there to database and shows a report. @todo move cumbersome entries processing/validating to api endpoints instead of doing all that on the page.
 * @todo add JSON back?
 * @param {*} param0 expects fields:
 * - **table** - if null or undef, tries to publish the whole env,else the specified kind of entity only. If specified table is "Signal", tries to find SulSignals in the same config. Likewise, if table is "TestBoard", will also look for Sul (as these are displayed on the same pages).
 * - **buttonLabel**
 * @returns
 */
const addFromFileForm = ({ table = null, buttonLabel }) => {
	const { currentWS } = useGlobal();
	const [parseReport, setParseReport] = useState(null);
	const [readerError, setReaderError] = useState();
	const dict = {
		TestBoards: 'Тестовые_платы',
		Groups: 'Группы',
		TestSignals: 'Сигналы_тестовых_плат',
		SulSignals: 'Сигналы_СУЛ',
	};
	const keys = Object.keys(dict);
	const validateEnvConfig = content => {
		if (typeof content == 'object') {
			if (content != null) {
				if ('Env' in content) {
					if (!('Sul' in content.Env)) {
						content.Env.Sul = '';
					}
					keys.map(item => {
						if (!(item in content.Env)) {
							content.Env.item = [''];
						}
					});
					return content;
				} else throw new Error('Отсутствует тег рабочего пространства');
			} else throw new Error('Файл пуст');
		} else throw new Error('Ошибка чтения файла');
	};
	const processHeader = async (header, env) => {
		if (Array.isArray(header)) {
			if (typeof header[0] == 'object') {
				console.log(
					'typeof is obj',
					typeof header[0],
					typeof header[0] == 'object'
				);
				const key = Object.keys(header[0])[0];
				const post = await multiplePostPatch(
					header[0][key].map(item => item.$),
					key,
					env
				);
				return post;
			} else {
				return { posted: 0, patched: 0 };
			}
		}
	};
	const nonEnvCase = async content => {
		let newContent = [];
		const key = table + 's';
		if (key in content) {
			newContent = content[key][table];
		}
		if (table == 'Signal') {
			if ('SulSignals' in content)
				newContent = [...newContent, ...content.SulSignals.SulSignal];
		}
		if (table == 'TestBoard') {
			if ('Sul' in content) newContent = [...newContent, ...content.Sul.Sul];
		}
		const report = await multiplePostPatch(
			newContent.map(item => item.$),
			table,
			currentWS
		);
		return report;
	};
	const envCase = async content => {
		const newContent = validateEnvConfig(content);
		const exists = await checkExistence('Scheme', newContent.Env.$.name);
		if (exists) {
			await deleteEntity('Scheme', newContent.Env.$.name);
		}
		const report = {
			Рабочее_пространство: await multiplePostPatch(newContent.Env.$, 'Scheme'),
		};
		const envs = await getList('Scheme');
		console.log('envs after post', envs);
		const env = envs.find(item => {
			return item.name == content.Env.$.name;
		});
		console.log('env', env);
		if (content.Env.Sul[0] != '') {
			console.log('sulparse', content.Env.Sul[0]);
			const sulPost = await multiplePostPatch(content.Env.Sul[0].$, 'Sul', env);
			report.СУЛ = sulPost;
		} else {
			report.СУЛ = { posted: 0, patched: 0 };
		}
		for (let i = 0; i < keys.length; i++) {
			const key = keys[i];
			report[dict[key]] = await processHeader(content.Env[key], env);
		}
		return report;
	};
	const process = async content => {
		try {
			const report = table ? await nonEnvCase(content) : await envCase(content);
			setParseReport(report);
			setReaderError(null);
		} catch (err) {
			setReaderError(err);
			console.log('invalid xml');
			setParseReport(null);
		}
	};
	const uploadAction = (e, file) => {
		if (!file) return;
		const reader = new FileReader();
		reader.onload = e => {
			try {
				parseString(e.target.result, (err, result) => {
					process(result);
				});
			} catch (err) {
				setReaderError(err);
				console.log('invalid xml');
				setParseReport(null);
			}
		};

		reader.onerror = () => {
			setReaderError(new Error('Не удалось прочитать файл'));
		};

		reader.readAsText(file);
	};
	return (
		<div>
			<OpenLocalFileModal
				uploadAction={(e, file) => uploadAction(e, file)}
				displayedLabel={buttonLabel}
				label={buttonLabel}
				uploadError={readerError}
				closeAfter={false}
				reloadOnClose={true}
				accept=".xml"
			>
				{parseReport && (
					<div className="flex flex-col w-full">
						<p className={headerStyles.modalHeader}>Отчет о загрузке</p>
						<div className={styles.report}>
							{Object.entries(parseReport).map(entry => {
								{
									return table == null ? (
										<span key={entry}>
											<h2 className={headerStyles.modalHeader}>{entry[0]}:</h2>
											{Object.entries(entry[1]).map(subEntry => (
												<p key={subEntry}>
													{subEntry[0]}: {subEntry[1]}
												</p>
											))}
										</span>
									) : (
										<span key={entry}>
											{entry[0]}: {entry[1]}
										</span>
									);
								}
							})}
						</div>
						<DownloadButton
							formData={parseReport}
							initName="report.json"
							label="Сохранить отчет"
						/>
					</div>
				)}
			</OpenLocalFileModal>
		</div>
	);
};
addFromFileForm.propTypes = {
	table: PropTypes.string.isRequired,
	listOfAll: PropTypes.arrayOf(PropTypes.shape({})),
	children: PropTypes.node,
};

export default addFromFileForm;
//bebebebababa
//thank fuck
