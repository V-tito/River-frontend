'use client';
import React, { useState, useEffect } from 'react';
import Modal from '../../../../_components/inlineModal';
import styles from './stateButton.module.css';
import PropTypes from 'prop-types';
import { useGlobal } from '../../../../GlobalState';
import { setSignalState, getSignalState } from '@/lib/api_wrap/protocol';
const StateButton = ({ sig, group }) => {
	const { currentWS } = useGlobal();
	const [error, setError] = useState(null);
	const [on, setOn] = useState();
	useEffect(() => {
		const fetchCurrentState = () => {
			let result;
			try {
				result = getSignalState(currentWS.name, group, sig.name);
				return {
					on: result.value,
					checked: result.freshness
						? String(result.freshness.split('.')[0])
						: '',
				};
			} catch (err) {
				setError(err);
				console.log(err);
				return {
					on: undefined,
					checked: null,
				};
			}
		};
		const initialState = fetchCurrentState();
		if (initialState != undefined) {
			setOn(initialState === 1);
		} else {
			const savedVariable = localStorage.getItem(`Signal_${sig.id}_state`);
			if (savedVariable) {
				console.log('got saved', savedVariable, 'for sig', sig.id);
				return savedVariable != null ? savedVariable === 1 : false;
			}
		}
	}, []);
	useEffect(() => {
		localStorage.setItem(`Signal_${sig.id}_state`, on);
		console.log('saved', on, 'for sig', sig.id);
	}, [sig, on]);
	const changeState = async () => {
		try {
			await setSignalState(currentWS.name, group, sig.name, !on);
			setOn(!on);
		} catch (err) {
			console.log(err);
			setError(err);
		}
	};
	console.log('state', on, 'for sig', sig.id);
	return (
		<div>
			<div className="flex flex-row">
				<button
					className={`${styles.stateButton} ${on == true ? styles.on : styles.off}`}
					onClick={changeState}
				>
					{on == true ? 'Вкл.' : 'Выкл.'}
				</button>
				<p className={styles.label}>
					{' ' +
						(on
							? sig.isStraight
								? sig.turnedOnStatusName
								: sig.turnedOffStatusName
							: sig.isStraight
								? sig.turnedOffStatusName
								: sig.turnedOnStatusName)}
				</p>
			</div>
			<Modal state={error}>{error ? error.message : ''}</Modal>
		</div>
	);
};
StateButton.propTypes = {
	sig: PropTypes.shape({
		id: PropTypes.number.isRequired,
		name: PropTypes.string.isRequired,
		isStraight: PropTypes.bool.isRequired,
		turnedOnStatusName: PropTypes.string,
		turnedOffStatusName: PropTypes.string,
	}),
	group: PropTypes.string,
};

export default StateButton;
