'use client';
import React, { useState } from 'react';
import PropTypes from 'prop-types';
import styles from './cards.module.css';
import buttonStyles from '@/styles/buttonStyles.module.css';
import AddFromFileModal from '../../../../_components/forms/addFromFileForm';
import ManageEntityForm from '../../forms/manageEntityForm';
import PopupControlled from '@/app/_components/popups/popupControlled';
import PopupForm from '@/app/_components/popups/popupForm';
const AddCard = ({ type, currentEnv }) => {
	const [open, setOpen] = useState(false);
	return (
		<button className={`${styles.card}`} onClick={() => setOpen(true)}>
			<div className={styles.plusContainer}>
				<span className={styles.plusSymbol}>+</span>
				<span className={styles.plusText}>Новый элемент</span>
			</div>
			<PopupControlled open={open} setOpen={setOpen} label="Создать элемент">
				<div className={buttonStyles.buttons}>
					<PopupForm buttonLabel={'Создать вручную'}>
						<ManageEntityForm table={type} typ="post"></ManageEntityForm>
					</PopupForm>
					<AddFromFileModal
						currentEnv={currentEnv}
						table={type}
					></AddFromFileModal>
				</div>
			</PopupControlled>
		</button>
	);
};
export default AddCard;
