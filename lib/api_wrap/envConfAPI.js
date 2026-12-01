import { netError } from './netError';
export default async function getEnvConf(envName) {
	let url = `/api/getEnvConfig/${envName}`;
	const response = await fetch(url, {
		method: 'GET',
	});
	if (!response.ok)
		throw netError(response, `при попытке доступа к ${envName}`);
	const result = await response.json();
	console.debug('res', result);
	return result?.content;
}
