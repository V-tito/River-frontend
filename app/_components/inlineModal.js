import React, { useEffect, useState } from 'react';
import styles from 'styles/modal.module.css';
import buttonStyles from '@/styles/buttonStyles.module.css';

import PropTypes from 'prop-types';

/**
 * @todo make a separate one for error display as that's its most common use-case.
 * @description Basically, this one is displayed inline and is visible if state is !(null||false).
 * Mode determines style, usually it's "error" (red border), also has "success" (green border) and "message" (no border)
 */
const InlineModal = ({ state, mode = 'error', children }) => {
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		setIsVisible(state != null && state != false);
	}, [state]);

	const onClose = () => {
		setIsVisible(false);
	};
	if (!isVisible) return null;
	console.log('imc', children);
	return (
		<div className={`${styles.containerInline} ${styles[mode]}`}>
			{children}
			<button
				onClick={onClose}
				className={`${buttonStyles.button} ${styles.deleteButtonInline}`}
			>
				Закрыть
			</button>
		</div>
	);
};
InlineModal.propTypes = {
	state: PropTypes.any,
	children: PropTypes.node,
};
export default InlineModal;
