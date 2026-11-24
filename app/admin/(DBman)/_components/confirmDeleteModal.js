import React, { useState } from 'react';
import styles from './modal.module.css';
import Modal from '../../../_components/inlineModal';
import PropTypes from 'prop-types';
import buttonStyles from '@/styles/buttonStyles.module.css';
import { deleteEntity } from '@/utils/api_wrap/configAPI';
import { useGlobal } from '../../../GlobalState';
import PopupControlled from '@/app/_components/popups/popupControlled';
/**
 * delete entity from base confirmation
 * @param {*} param0 fields:
 * - *target* - entity to be deleted
 * - *refresh* - action to perform after successful removal (needs to update dataView state in accordance with actual db data, so usually would be a fetch-and-set from base)
 * @returns jsx
 */
const ConfirmDeleteModal = ({
	target,
	refresh = () => {
		window.location.reload();
	},
}) => {
	const { currentWS } = useGlobal();
	console.log('confirm delete modal target', target);
	const [open, setOpen] = useState(false);
	const [error, setError] = useState(null);

	const onConfirm = async () => {
		try {
			console.log('configured url from onconfirm', target);
			await deleteEntity(
				target.type,
				target.name,
				currentWS.name,
				target?.group
			);
			refresh();
		} catch (err) {
			if (err instanceof Error) {
				setError(err);
				console.log(`Error: ${err.message}`);
			}
		}
	};

	return (
		<button
			className={`${buttonStyles.button} ${buttonStyles.buttonFlex} ${buttonStyles.deleteButton}`}
			onClick={setOpen(true)}
		>
			Удалить
			<PopupControlled
				open={open}
				setOpen={setOpen}
				label="Подтверждение действия"
			>
				<p className={styles.message}>
					Удаление этого элемента повлечет удаление всех зависящих от него
					элементов. Вы уверены, что хотите продолжить?
				</p>
				<div className={buttonStyles.buttons}>
					<button
						onClick={onConfirm}
						className={`${buttonStyles.button}  ${buttonStyles.menuButton}`}
					>
						Подтвердить
					</button>
					<button
						onClick={() => close()}
						className={`${buttonStyles.button}  ${buttonStyles.deleteButton}`}
					>
						Отменить
					</button>
					<Modal target={error}>{error ? error.message : ''}</Modal>
				</div>
			</PopupControlled>
		</button>
	);
};
ConfirmDeleteModal.propTypes = {
	target: PropTypes.string.isRequired,
};

export default ConfirmDeleteModal;
