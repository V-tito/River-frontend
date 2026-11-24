'use client';
import React from 'react';
import PropTypes from 'prop-types';
import Popup from 'reactjs-popup';
import styles from './popup.module.css';
import FlexMenuButton from '../buttons/flexMenuButton';
import HeaderWithCloseButton from './headerWithCloseButton';
import './popup.css';

const PopupForm = ({
	buttonLabel,
	buttonTitle,
	label = null,
	children,
	onOpen,
}) => {
	return (
		<Popup
			trigger={
				<FlexMenuButton buttonTitle={buttonTitle} buttonLabel={buttonLabel} />
			}
			closeOnDocumentClick={false}
			onOpen={onOpen}
		>
			{close => (
				<div className={styles.container}>
					<HeaderWithCloseButton
						header={label ? label : buttonTitle}
						closeAction={close}
					/>
					{children}
				</div>
			)}
		</Popup>
	);
};

PopupForm.propTypes = {
	buttonLabel: PropTypes.string.isRequired,
	children: PropTypes.node,
};

export default PopupForm;
