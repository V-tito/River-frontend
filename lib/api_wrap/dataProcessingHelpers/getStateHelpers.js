import {
	getSulState,
	getBoardState,
	getSignalState,
} from '@/lib/api_wrap/protocol';
async function fetchCurrentState(
	envName,
	sig,
	setPollingError,
	board = false,
	sul = false
) {
	let result;
	let last = Date.now();
	console.log('fetching', sig.name, 'start', last);
	try {
		if (board) {
			if (sul) result = await getSulState(envName);
			else result = await getBoardState(sig.name);
		} else {
			result = await getSignalState(envName, sig.parentGroup, sig.name);
		}
		console.log('fetching', sig.name, 'set api in', Date.now() - last);
		last = Date.now();
		console.log(
			'fetching',
			sig.name,
			'waiting for response in',
			Date.now() - last
		);
		last = Date.now();
		console.log(
			'fetching',
			sig.name,
			'waiting for result in',
			Date.now() - last
		);
		console.log('received:', result);
		setPollingError('ok');

		if (!board) {
			return [
				sig.name,
				{
					on: result.value,
					checked: String(result.freshness.split('.')[0]),
				},
			];
		} else {
			return [
				sig.name,
				{
					on: result,
				},
			];
		}
	} catch (err) {
		setPollingError(err);
		console.log(err);
		return [
			sig.name,
			{
				on: undefined,
				checked: null,
			},
		];
	}
}
export async function fetchAllStates(
	envName,
	isEnvEnabled,
	signals,
	setPollingError,
	responseWaiting,
	setResponseWaiting,
	setAllStates,
	board = false,
	sul = false
) {
	console.debug('schemeEnabled', isEnvEnabled);
	if (!responseWaiting.current && isEnvEnabled.current) {
		try {
			setResponseWaiting(true);
			console.log('start mapping on data', signals);
			const results = await Promise.all(
				signals.map(item =>
					fetchCurrentState(envName, item, setPollingError, board, sul)
				)
			);
			console.log('polling results', results);
			setAllStates(prev => {
				const upd = { ...prev };
				results.forEach(result => {
					upd[result[0]] = result[1];
				});
				return upd;
			});
		} catch (err) {
			setPollingError(err);
			setAllStates(
				signals.reduce((acc, item) => {
					return {
						...acc,
						[item.name]: {
							on: undefined,
							checked: null,
						},
					};
				}, {})
			);
		} finally {
			setResponseWaiting(false);
		}
	}
}
