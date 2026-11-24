import {
	fetchAllSignalsInTheEnv,
	fetchOutputsOfAllBoards,
} from '@/utils/api_wrap/dataProcessingHelpers/getHelpers';
export async function GET(req) {
	const envName = req.query.envName; //schemeName
	try {
		const byGroup = await fetchAllSignalsInTheEnv(
			envName,
			true //sort signals into inputs and outputs
		);
		const byBoard = await fetchOutputsOfAllBoards(envName, false); //false goes for if it's sul
		const result = { byGroup, byBoard };
		Response.status(200).json(result);
	} catch (err) {
		console.debug('error in sigs for tests', err);
		if (err instanceof Error) {
			Response.status(500).json({ message: err.message });
		} else {
			Response.status(500).json({ message: 'неизвестная ошибка' });
		}
	}
}
