'use client';
import React, { useContext, useEffect, useState } from 'react';
import styles from './form.module.css'; // Updated import path
import Modal from '../modals/inlineModal';
import buttonStyles from '@/styles/buttonStyles.module.css';
import configs from './configs';
import { useForm } from 'react-hook-form';
import PropTypes from 'prop-types';
import {
	postHelper,
	patchHelper,
} from '@/utils/api_wrap/dataProcessingHelpers/postPatchHelpers';
import formContext from './formContext';
import fields from './fields';

/**
 * Renders a form for editing a DB entity (re: env,testboard,sul,signal or group). TODO make interfaces for DB entities in utils/
 * Needs to be rendered within a formContextProvider (added to avoid prop drilling bc rn this form is rendered
 * 2 levels deeper in the component tree than where the best place to calc its props is. it is possible that it'd be better
 * for human readability to refactor it so that form is imported on a page and passed to DataView as a child)
 * @param {*} param0 {
 * - **table**:TODO replace to config,determines the entity to be edited;
 * (fields requiring this variable for rendering are called parentGroup, testBoard and parentSul
 * and should not be included in passed config unless parentNames are also passed);
 * - **typ**: 'post' or 'patch', defines helper called on submit as well as header;
 * - **prototype**: an og object to be edited; its values will be used as defaults. if not provided, forms use defaultPrototype from context instead.
 *   }
 * @returns the form component
 */
const ManageEntityForm = ({ table, typ = 'post', prototype = null }) => {
	//TODO interface for table
	const [error, setError] = useState(null);
	const {
		defaultPrototype,
		afterSubmit,
		parentNames,
		preprocessPrototype,
		currentWS,
	} = useContext(formContext);
	const config = configs[table];
	const defaults = preprocessPrototype(prototype ?? defaultPrototype);
	console.debug('defaults in addform', defaults);
	const { register, handleSubmit, reset, resetDefaultValues, watch } = useForm({
		defaultValues: defaults,
	});
	const watchers = config.reduce((acc, field) => {
		return { ...acc, [field.id]: watch(field.id) };
	}, {});

	const onSubmit = async data => {
		setError(null);
		helper = typ == 'post' ? postHelper : patchHelper;
		try {
			await helper(data, table, currentWS);
			afterSubmit();
		} catch (err) {
			if (err instanceof Error) {
				setError(err);
			}
		}
	};
	//i was trying to fix some sort of bug hence doubling code
	useEffect(() => {
		if (prototype) {
			const defObj = preprocessPrototype(prototype);
			resetDefaultValues(defObj);
		}
	}, [prototype]);

	return (
		<form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
			{config.map(field => (
				<div key={field.id}>
					<label className={styles.label} htmlFor={field.id}>
						{field.label}
					</label>
					{fields[field.type]({
						field,
						register,
						watchers,
						options:
							fields.type == 'select' ? (parentNames?.[field.id] ?? []) : [],
					})}
				</div>
			))}
			<div className={buttonStyles.buttons}>
				<button
					type="submit"
					className={`${buttonStyles.button} ${buttonStyles.buttonFlex} ${buttonStyles.menuButton}`}
				>
					{typ == 'post' ? 'Создать' : 'Отправить'}
				</button>
				<button
					type="reset"
					className={`${buttonStyles.button} ${buttonStyles.buttonFlex} ${buttonStyles.menuButton}`}
					onClick={() => reset()}
				>
					Очистить
				</button>
			</div>
			<div>
				<Modal state={error}>{error?.message ?? ''}</Modal>
			</div>
		</form>
	);
};

ManageEntityForm.propTypes = {
	table: PropTypes.string.isRequired,
	typ: 'post' | 'patch' | null,
};

export default ManageEntityForm;
