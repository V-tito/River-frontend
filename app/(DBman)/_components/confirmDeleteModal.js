import React, { useState } from 'react';
import styles from 'styles/modal.module.css';
import Modal from '../../_components/inlineModal';
import PropTypes from 'prop-types';
import buttonStyles from '@/styles/buttonStyles.module.css';
import PopupControlled from '@/app/_components/popups/popupControlled';
/**
 * generic component for delete? dialog window.
 * @param {*} param0 fields:
 * - *delFunc* - function to delete target (has to accept no args)
 * - *refresh* - action to perform after successful removal
 * (needs to update page state in accordance with actual data, so
 * the default if the costly action of page reload)
 */
const ConfirmDeleteModal = ({
	delFunc = () => {},
	refresh = () => {
		window.location.reload();
	},
	message = 'Удалить?',
	buttonLabel = 'Удалить',
}) => {
	const [open, setOpen] = useState(false);
	const [error, setError] = useState(null);

	const onConfirm = async () => {
		try {
			await delFunc();
			await refresh();
			setOpen(false);
		} catch (err) {
			if (err instanceof Error) {
				setError(err);
			}
		}
	};

	return (
		<button
			className={`${buttonStyles.button} ${buttonStyles.buttonFlex} ${buttonStyles.deleteButton}`}
			onClick={() => setOpen(true)}
		>
			{buttonLabel}
			<PopupControlled
				open={open}
				setOpen={setOpen}
				label="Подтверждение действия"
			>
				<p className={styles.message}>{message}</p>
				<div className={buttonStyles.buttons}>
					<button
						onClick={onConfirm}
						className={`${buttonStyles.button}  ${buttonStyles.menuButton}`}
					>
						Подтвердить
					</button>
					<button
						onClick={() => setOpen(false)}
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
