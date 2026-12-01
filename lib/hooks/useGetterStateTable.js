import { useState, useRef, useEffect } from 'react';
import { fetchAllStates } from '@/lib/api_wrap/dataProcessingHelpers/getStateHelpers';
/**
 * Is used to manage polling of signal/board states from backend. every second calls
 * a function to asyncronously request state of each signals in given list from backend.
 * polling results are saved in a state var.
 * Clears polling interval on pagehide.
 * Potential problem: have not been tested for durability, may well break with many signals.
 * @param {*} envName
 * @param {*} pollFlagRef - ref to envOn. might be bad design, ai-assisted decision to
 * avoid re-subscripting to envOn globalState, which risks potentially missing
 * the moment of its change
 * @param {*} gettersListRef - ref to the list of signals (should be of a DBentity interface, either signal, testBoard or sul).
 * also only ref due to an ai-assisted attempt to catch a bug. @todo check if i can make it work w/a ref overcomplication
 * @param {*} setPollingError - the global state setter of the same name in all use cases tbh
 * @param {*} board - a bool flag determining whether to poll signals (if false) or boards (if true)
 * @returns a record with fields:
 *  - **getterStates** - a state, record of {name: {on:number,valid:bool,checked:string|undef}},
 * - **loadingTable** - a flag, if it's *true*, the state above hasn't properly initialized yet (the first fetch has started, but isn't complete),
 * - **resetPolling** - a func to restart polling, particularly if *gettersListRef* changes,
 *  since it's *current* field is what is passed to poll. **Needs to be called manually from the page**.
 */
export default function useGetterStateTable(
	envName,
	pollFlagRef,
	gettersListRef,
	setPollingError,
	board = false,
	sul = false
) {
	const [getterStates, setGetterStates] = useState(
		Array.isArray(gettersListRef.current)
			? gettersListRef.current.reduce((acc, sig) => {
					return { ...acc, [sig.name]: { on: -1, valid: false } };
				}, {})
			: {}
	);
	const [loadingTable, setLoadingTable] = useState(false);
	const responseWaiting = useRef(false);
	const setResponseWaiting = val => {
		responseWaiting.current = val;
	};
	const intervalId = useRef();

	const resetPolling = () => {
		console.debug('entered reset polling');
		if (!Array.isArray(gettersListRef.current)) {
			console.debug('polling ref current is no array', gettersListRef.current);
			setGetterStates({});
			if (intervalId.current) clearInterval(intervalId.current);
			return;
		}
		setLoadingTable(true);
		setGetterStates(
			gettersListRef.current.reduce((acc, sig) => {
				return { ...acc, [sig.name]: { on: -1, valid: false } };
			}, {})
		);
		if (intervalId.current) clearInterval(intervalId.current);
		const firstFetch = async () => {
			console.debug('first fetch');
			await fetchAllStates(
				envName,
				pollFlagRef,
				gettersListRef.current,
				setPollingError,
				responseWaiting,
				setResponseWaiting,
				setGetterStates,
				board,
				sul
			);
			console.debug('loading false');
			setLoadingTable(false);
		};
		firstFetch();
		intervalId.current = setInterval(
			fetchAllStates,
			1000,
			envName,
			pollFlagRef,
			gettersListRef.current,
			setPollingError,
			responseWaiting,
			setResponseWaiting,
			setGetterStates,
			board
		);
	};

	useEffect(() => {
		if (typeof window === 'undefined') return;
		window.addEventListener('pagehide', () => {
			if (intervalId.current) clearInterval(intervalId.current);
		});
	}, []);
	return { getterStates, loadingTable, resetPolling };
}
