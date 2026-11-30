import fs from 'fs-extra';
import path from 'path';
/**find the constructor clunky, so thin wrapper it is */
export function makeErrorResponse(status = 500, message = 'хз') {
	return new Response(JSON.stringify({ message }), { status });
}
const allowedCategories = ['CPbackgrounds', 'tests', 'CPs'];
const safeBasePath = path.join(process.cwd(), '../vault');

/**
 * generates target folder in vault from envName and category.
 * also checks if envname and category from query are defined at all.
 * @param {string|undefined} envName
 * @param {string|undefined} category should be in allowedCategories, will return error Response otherwise
 * @returns {string|Response} string path to target folder if generation was successful,
 *  Response with error code otherwise (e.g. if one of the params is undef after all)
 */
function getFolder(envName, category) {
	if (!envName || envName == undefined)
		return makeErrorResponse(400, 'Не указано рабочее пространство');
	if (!category || category == undefined)
		return makeErrorResponse(400, 'Не указана категория файлов');
	if (!allowedCategories.includes(category))
		return makeErrorResponse(400, 'Указана неподдерживаемая категория файлов');
	const folder = `${safeBasePath}/${envName}/${category}`;
	return folder;
}
/**
 * generates path to file (including and not including filename itself).
 * also checks if envname and category from query are defined at all.
 * does not consider an undefined **filename** an error, though
 * @param {string|undefined} envName
 * @param {string|undefined} category
 * @param {string|undefined} filename
 * @returns {Record<string, string>|Response} Response (w error code) if smth went wrong, and a dict of {folder, fullPath} if generation of those was successful
 */
function getPath(envName, category, filename) {
	const folder = getFolder(envName, category);
	if (folder?.status) return folder;
	const fullPath = filename
		? `${folder}/${filename}`
		: (folder ?? safeBasePath);
	console.debug('fp', fullPath);
	if (!fullPath.startsWith(safeBasePath)) {
		return makeErrorResponse(403, 'Нет доступа');
	}
	return { folder, fullPath };
}
/**counterintuitively, returns null when everything is fine
 * (returns response with 404 code when there's no such env)
 * @param {string} envName the name of target env from request
 * */
async function validateEnv(envName) {
	console.debug(
		'files access: trying to readdir at base path in non-post request'
	);
	const envs = await fs.readdir(safeBasePath);
	console.debug('envs', envs);
	if (!envs.includes(envName))
		return makeErrorResponse(404, 'Несуществующее рабочее пространство');
	else return null;
}
export { safeBasePath, getFolder, validateEnv, getPath };
