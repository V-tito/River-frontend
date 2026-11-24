'use client';
import React from 'react';
import Popup from 'reactjs-popup';
import styles from './popup.module.css';
import HeaderWithCloseButton from './headerWithCloseButton';
import './popup.css';

export default function PopupControlled({
	open,
	setOpen,
	label = null,
	children,
}) {
	return (
		<Popup
			open={open}
			closeOnDocumentClick={false}
			onClose={() => setOpen(false)}
		>
			<div className={styles.container}>
				<HeaderWithCloseButton
					header={label}
					closeAction={() => setOpen(false)}
				/>
				{children}
			</div>
		</Popup>
	);
}
