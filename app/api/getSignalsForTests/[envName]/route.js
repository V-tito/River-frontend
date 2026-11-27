import {
	fetchAllSignalsInTheEnv,
	fetchOutputsOfAllBoards,
} from '@/lib/api_wrap/dataProcessingHelpers/getHelpers';
export async function GET(req, { params }) {
	const { envName } = await params;
	try {
		const byGroup = await fetchAllSignalsInTheEnv(
			envName,
			true //sort signals into inputs and outputs
		);
		const byBoard = await fetchOutputsOfAllBoards(envName, false); //false goes for if it's sul
		const result = { byGroup, byBoard };
		return Response.json(result);
	} catch (err) {
		console.debug('error in sigs for tests', err);
		if (err instanceof Error) {
			return new Response({ status: 500, message: err.message });
		} else {
			return new Response({ status: 500, message: String(err) });
		}
	}
}
