import { getList } from '@/lib/api_wrap/configAPI';

function formatSignalsByType(signals, groupName) {
	return signals.reduce(
		(acc, item) => {
			const sigFormated = { ...item, parentGroup: groupName };
			return item.isOutput
				? { ...acc, outputs: [...acc.outputs, sigFormated] }
				: { ...acc, inputs: [...acc.inputs, sigFormated] };
		},
		{ outputs: [], inputs: [] }
	);
}
/**
 *
 * @param {*} envName
 * @returns an object with fields {boards,groups, sul}, where each field's value is a {name:id} map
 */
export async function fetchGroupsAndBoards(envName) {
	const response = await fetch(`/api/getListsOfGroupsAndBoards/${envName}`);
	const data = await response.json();
	if (!response.ok) {
		throw new Error(`Ошибка сети ${response.status}`);
	}
	return data;
}

/**
 * returns signals of the env, sorted by group and, optionally, into inputs and outputs within groups
 * @param {*} envName
 * @param {*} sorted a bool: whether to sort into inputs and outputs
 * @param {*} sul a bool: whether to provide the sul signals or tb ones
 * @returns a {group: []} or {group:{inputs:[],outputs:[]}}
 * @throws on failure to fetch groups; also catches nothing, so expect netErrors from calls to RiverAPi to emerge here
 */
export async function fetchAllSignalsInTheEnv(
	envName,
	sorted = false,
	sul = false
) {
	const newGroups = await getList('GroupOfSignals', envName);
	console.debug('got newGroups in fetchAllSignals');
	if (Array.isArray(newGroups)) {
		if (newGroups.length > 0) {
			const promises = newGroups.map(async group => {
				try {
					const temp = await getList(
						sul ? 'SulSignal' : 'Signal',
						group.name,
						envName
					);
					if (temp != undefined) {
						if (!sorted) {
							return {
								[String(group.name)]: temp.map(item => {
									const entry = {
										...item,
										parentGroup: group.name,
									};
									if (sul) entry.bool = item.firstBit == item.lastBit;
									return entry;
								}),
							};
						} else {
							return {
								[String(group.name)]: formatSignalsByType(temp, group.name),
							};
						}
					} else {
						return { [String(group.name)]: [] };
					}
				} catch (err) {
					console.debug('error making sigs by group', err);
				}
			});
			console.debug('got promises in fetchallsigs');
			const resultsArray = await Promise.all(promises);
			const resultsrecord = resultsArray.reduce((acc, res) => {
				return { ...acc, ...res };
			}, {});
			console.debug('made results for by group', 'with sul', sul);
			if (!sorted) {
				const newList = Object.values(resultsrecord).reduce((acc, temp) => {
					return [...acc, ...temp];
				}, []);
				return { data: resultsrecord, groups: newGroups, list: newList };
			} else {
				return { data: resultsrecord, groups: newGroups };
			}
		} else {
			return { data: {}, groups: [] };
		}
	} else {
		throw new Error('не удалось получить список групп');
	}
}

export async function fetchOutputsOfAllBoards(envName, isSul = false) {
	const boards = await getList('TestBoard', envName);
	//const sul = await getList('Sul', envName);
	const groups = await getList('GroupOfSignals', envName);
	if (Array.isArray(boards) && Array.isArray(groups)) {
		if (boards.length > 0 && groups.length > 0) {
			const promises = groups.map(async group => {
				const temp = await getList(
					//isSul ? 'SulSignal' :
					'Signal',
					group.name,
					envName
				);
				if (temp != undefined) {
					return temp;
				} else return;
			});
			const sigArrays = await Promise.all(promises);
			const sigs = sigArrays.reduce((acc, arr) => {
				return [...acc, ...arr];
			}, []);
			console.debug('got sigs in inps by board');
			const inputs = boards.reduce((acc, board) => {
				const toAdd = sigs.filter(
					item => item.testBoard.name == board.name && item.isOutput
				);
				return {
					...acc,
					[board.name]: toAdd,
				};
			}, {});
			console.debug('composed inputs');
			//const sulsigs = temp.filter(item => item.parentSul.name == sul.name);
			return { ...inputs };
			//, [sul]: sulsigs };
		} else return {};
	} else throw new Error('не удалось получить список групп или список плат');
}
