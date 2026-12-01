import path from 'path';
import { getList } from '@/lib/api_wrap/configAPI';
import { Builder } from 'xml2js';
import { fetchAllSignalsInTheEnv } from '@/lib/api_wrap/dataProcessingHelpers/getHelpers';
const processEnvConfig = async envName => {
	const res = {};
	//fetch env
	res.Env = {};
	const schemes = await getList('Scheme');

	const scheme = schemes.find(item => item.name == envName);
	delete scheme.id;
	res.Env.$ = scheme;
	//fetch groups
	const groups = await getList('GroupOfSignals', envName);
	res.Env.Groups = [{ GroupOfSignals: [] }];
	groups.map(item => {
		if ('id' in item) delete item.id;
		res.Env.Groups[0].GroupOfSignals.push({ $: item });
	});
	//fetch tbs
	const boards = await getList('TestBoard', envName);
	res.Env.TestBoards = [{ TestBoard: [] }];
	boards.map(item => {
		if ('id' in item) delete item.id;
		res.Env.TestBoards[0].TestBoard.push({ $: item });
	});
	//fetch sul
	const Sul = await getList('Sul', envName);
	if (Sul != null) delete Sul.id;
	res.Env.Sul = [{ $: Sul }];
	//fetch sigs
	const sigs = await fetchAllSignalsInTheEnv(envName, false, false);
	res.Env.TestSignals = [{}];
	if ('list' in sigs)
		res.Env.TestSignals[0].Signal = sigs.list.reduce((acc, item) => {
			if ('id' in item) delete item.id;

			return [...acc, { $: { ...item, testBoard: item.testBoard.name } }];
		}, []);
	else res.Env.TestSignals[0].Signal = [];
	//fetch Sulsigs
	const Sulsigs = await fetchAllSignalsInTheEnv(envName, false, true);
	res.Env.SulSignals = [{}];
	if ('list' in Sulsigs) {
		res.Env.SulSignals[0].SulSignal = Sulsigs.list.reduce((acc, item) => {
			if ('id' in item) delete item.id;
			return [...acc, { $: { ...item, parentSul: item.parentSul.name } }];
		}, []);
	} else res.Env.SulSignals[0].SulSignal = [];
	return res;
};
export async function GET(req, { params }) {
	const { envName } = await params;
	try {
		const result = await processEnvConfig(envName);
		var builder = new Builder();
		var xml;
		xml = builder.buildObject(result);
		console.debug('xml', xml);
		return Response.json({ content: xml });
	} catch (err) {
		return Response.json(
			{ message: err.message ?? String(err) },
			{ status: 500 }
		);
	}
}
