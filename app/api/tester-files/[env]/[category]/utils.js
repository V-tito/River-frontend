import fs from 'fs-extra';
import path from 'path';
const allowedCategories = ['CPbackgrounds', 'tests', 'CPs'];
const safeBasePath = path.join(process.cwd(), '../vault');
function getFolder(envName, category) {
	if (!envName)
		new Response('', {
			status: 400,
			message: 'Не указано рабочее пространство',
		});
	if (!category)
		new Response('', {
			status: 400,
			message: 'Не указана категория файлов',
		});
	if (!allowedCategories.includes(category))
		new Response('', {
			status: 400,
			message: 'Указана неподдерживаемая категория файлов',
		});
	const folder = `${safeBasePath}/${envName}/${category}`;
	return folder;
}
function getPath(envName, category, filename) {
	const folder = getFolder(envName, category);
	const fullPath = filename
		? `${folder}/${filename}`
		: (folder ?? safeBasePath);
	console.debug('fp', fullPath);
	if (!fullPath.startsWith(safeBasePath)) {
		return new Response('', { status: 403, message: 'Нет доступа' });
	}
	return { folder, fullPath };
}
async function validateEnv(envName) {
	console.debug(
		'files access: trying to readdir at base path in non-post request'
	);
	const envs = await fs.readdir(safeBasePath);
	console.debug('envs', envs);
	if (!envs.includes(envName))
		return new Response({
			status: 404,
			message: 'Несуществующее рабочее пространство',
		});
}
export { safeBasePath, getFolder, validateEnv, getPath };
