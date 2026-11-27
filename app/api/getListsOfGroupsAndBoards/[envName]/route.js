import { getList } from '@/lib/api_wrap/configAPI';
export async function GET(req, { params }) {
	const { envName } = await params;
	try {
		const resBoards = await getList('TestBoard', envName);
		const resGroups = await getList('GroupOfSignals', envName);
		const resSul = await getList('Sul', envName);
		const tempBoardNames = resBoards.reduce((acc, item) => {
			return (acc = { ...acc, [item.name]: item.id });
		}, {});
		const tempGroupNames = resGroups.reduce((acc, item) => {
			return (acc = { ...acc, [item.name]: item.id });
		}, {});
		return Response.json({
			boards: tempBoardNames,
			groups: tempGroupNames,
			sul: resSul ? { [resSul.name]: resSul.id } : null,
		});
	} catch (err) {
		if (err instanceof Error) {
			return new Response({ status: 500, message: err.message });
		} else {
			return new Response({ status: 500, message: String(err) });
		}
	}
}
