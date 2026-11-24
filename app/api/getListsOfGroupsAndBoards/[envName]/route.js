import { getList } from '@/utils/api_wrap/configAPI';
export async function GET(req) {
	const { envName } = req.query;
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
		Response.status(200).json({
			boards: tempBoardNames,
			groups: tempGroupNames,
			sul: resSul ? { [resSul.name]: resSul.id } : null,
		});
	} catch (err) {
		if (err instanceof Error) {
			Response.status(500).json({ message: err.message });
		} else {
			Response.status(500).json({ message: String(err) });
		}
	}
}
