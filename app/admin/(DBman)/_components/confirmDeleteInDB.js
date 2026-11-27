import React, { useContext, useState } from 'react';
import PropTypes from 'prop-types';
import { deleteEntity } from '@/lib/api_wrap/configAPI';
import { useGlobal } from '../../../GlobalState';
import ConfirmDeleteModal from '../../_components/confirmDeleteModal';
import { formContext } from './forms/formContext';
/**
 * delete entity from base confirmation
 * @param {*} param0 fields:
 * - *target* - entity to be deleted
 * - *refresh* - action to perform after successful removal (needs to update dataView state in accordance with actual db data, so usually would be a fetch-and-set from base)
 * @returns jsx
 */
const ConfirmDeleteInDB = ({
	target,
	refresh = () => {
		window.location.reload();
	},
}) => {
	const { afterSubmit } = useContext(formContext);
	const { currentWS } = useGlobal();
	console.log('confirm delete modal target', target);
	const onConfirm = async () => {
		await deleteEntity(target.type, target.name, currentWS.name, target?.group);
	};
	return (
		<ConfirmDeleteModal
			delFunc={onConfirm}
			refresh={afterSubmit}
			message="Удаление этого элемента повлечет удаление всех зависящих от него
	элементов. Вы уверены, что хотите продолжить?"
		/>
	);
};
ConfirmDeleteInDB.propTypes = {
	target: PropTypes.string.isRequired,
};

export default ConfirmDeleteInDB;
