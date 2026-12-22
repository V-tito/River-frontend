import styles from './stateTable.module.css';
import StateIndicator from '../../_components/stateIndicator';
import React, { useEffect, useRef } from 'react';
import { useGlobal } from '../../../GlobalState';
import PropTypes from 'prop-types';
import useGetterStateTable from 'hooks/useGetterStateTable';
/**
 * more of a legasy component, renders a table depicting state of all passed in data signals
 * or whether there is a connection to passed boards (mode depends on "board" prop).
 * @param {*} param0 has fields **data** (array of DBentity interfaces, signals or boards, depending on mode),
 * **board** for deciding mode and **sul** for render (determines some labels)
 */
const IndicatorsTable = ({ data, board = false, sul = false }) => {
	const { currentWS, setPollingError, envOn } = useGlobal();
	const dataRef = useRef([]);
	const onRef = useRef(false);
	dataRef.current = Array.isArray(data) ? data : [data];
	useEffect(() => {
		onRef.current = envOn;
	});
	const { getterStates, loadingTable, resetPolling } = useGetterStateTable(
		currentWS.name,
		onRef,
		dataRef,
		setPollingError,
		board,
		sul
	);
	useEffect(() => {
		dataRef.current = Array.isArray(data) ? data : [data];
		resetPolling();
	}, [data]);
	if (loadingTable) return <p>Загрузка...</p>;
	useEffect(() => {
		console.debug('getterstates', getterStates);
	}, [getterStates]);
	return (
		<table className={styles.table}>
			<thead>
				<tr>
					<th className={styles.th}>Имя</th>
					<th className={styles.th}>Состояние</th>
				</tr>
			</thead>
			<tbody>
				{dataRef.current.length > 0 ? (
					dataRef.current.map(item => (
						<tr key={item.id}>
							<td className={`${styles.td} ${styles.namer}`}>{item.name}</td>
							<td className={styles.td}>
								<StateIndicator
									on={getterStates[item.name].on}
									turnedOnStatusName={
										!board
											? item.isStraight
												? item.turnedOnStatusName
												: item.turnedOffStatusName
											: sul
												? 'Есть соединение с СУЛ'
												: 'Есть соединение с платой'
									}
									turnedOffStatusName={
										!board
											? item.isStraight
												? item.turnedOffStatusName
												: item.turnedOnStatusName
											: sul
												? 'Нет соединения с СУЛ'
												: 'Нет соединения с платой'
									}
									lastCheckTime={getterStates[item.name].checked}
								/>
							</td>
						</tr>
					))
				) : (
					<tr>
						<td colSpan="2" className={styles.td}>
							Данных нет
						</td>
					</tr>
				)}
			</tbody>
		</table>
	);
};
IndicatorsTable.propTypes = {
	data: PropTypes.arrayOf(PropTypes.shape({})),
	board: PropTypes.bool,
	group: PropTypes.string,
};
export default IndicatorsTable;
