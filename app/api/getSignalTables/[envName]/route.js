import { fetchAllSignalsInTheEnv } from '@/lib/api_wrap/dataProcessingHelpers/getHelpers';
export async function GET(request, { params }) {
	const { envName } = await params;
	const searchParams = request.nextUrl.searchParams;
	const sortedSignals = searchParams.get('sortedSignals') ?? false;
	const sul = searchParams.get('sul') ?? false;
	console.debug(sul);
	try {
		const result = await fetchAllSignalsInTheEnv(envName, sortedSignals, sul);
		return Response.json(result);
	} catch (err) {
		if (err instanceof Error) {
			return new Response({ status: 500, message: err.message });
		} else {
			return new Response({ status: 500, message: String(err) });
		}
	}
}
