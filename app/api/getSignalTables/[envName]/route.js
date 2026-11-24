import { fetchAllSignalsInTheEnv } from '@/utils/api_wrap/dataProcessingHelpers/getHelpers';
export async function GET(req, res) {
	const envName = req.query.envName; //schemeName
	let sorted = false;
	if ('sortedSignals' in req.query) {
		sorted = req.query.sortedSignals;
	}
	let namesOnly = false;
	if ('namesOnly' in req.query) {
		namesOnly = req.query.namesOnly;
	}
	let sul = false;
	if ('sul' in req.query) {
		sul = req.query.sul;
	}
	try {
		const result = await fetchAllSignalsInTheEnv(envName, sorted, sul);
		res.status(200).json(result);
	} catch (err) {
		if (err instanceof Error) {
			res.status(500).json({ message: err.message });
		} else {
			res.status(500).json({ message: 'неизвестная ошибка' });
		}
	}
}
