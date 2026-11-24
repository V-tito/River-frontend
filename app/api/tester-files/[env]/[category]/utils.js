const allowedCategories = ['CPbackgrounds', 'tests', 'CPs'];
const safeBasePath = path.join(process.cwd(), '../vault');
function getFolder(req) {
	// Configured server path
	const env = req.query.env;
	if (!env)
		return Response.status(400).json({
			message: 'Не указано рабочее пространство',
		});
	const category = req.query.category;
	if (!category)
		return Response.status(400).json({
			message: 'Не указана категория файлов',
		});
	if (!allowedCategories.includes(category))
		return Response.status(400).json({
			message: 'Указана неподдерживаемая категория файлов',
		});
	const folder = `${safeBasePath}/${env}/${category}`;
	return folder;
}
function getPath(req) {
	const filename = req.query?.filename;
	const folder = getFolder(req);
	const fullPath = filename ? `${folder}/${filename}` : folder;
	if (!fullPath.startsWith(safeBasePath)) {
		return Response.status(403).json({ message: 'Нет доступа' });
	}
	return { folder, fullPath };
}
async function validateEnv(req) {
	console.debug(
		'files access: trying to readdir at base path in non-post request'
	);
	const envs = await fs.readdir(safeBasePath);
	console.debug('envs', envs);
	if (!envs.includes(req.query.env))
		return Response.status(404).json({
			message: 'Несуществующее рабочее пространство',
		});
}
export { safeBasePath, getFolder, validateEnv, getPath };
