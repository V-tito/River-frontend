import { netError } from '@/lib/api_wrap/netError';

/**
 * get list of all db entities of given type with given parent.
 * @param type - the db entity.
 * @param parentName - group if type is signal or sulsignal, env otherwise
 * @param envName - env if type is signal or sulsignal, omittable otherwise
 * @returns array of entities; **on request failure, throws netError that needs to be caught where this func is implemented**
 */
export async function getList(
	typ: string,
	parentName: string | null = null,
	envName: string | null = null
) {
	let api,
		type = typ == 'Env' ? 'Scheme' : typ; //the names mismatch between front and back; 'scheme is an old name for work environment
	/**Warning: in river api, with all entities BUT signals
	 * request param *parentName* expects the name of env,
	 * but *with signals and sulsignals*,
	 * *parentName* expects the name of GROUP and *schemeName* expects the name of env
	 */
	if (['Signal', 'SulSignal'].includes(type)) {
		if (parentName == null || envName == null) {
			throw new Error(`Недостаточно параметров`);
		}
		api = `${process.env.API_URL}/api/river/v1/configurator/${type}?parentName=${parentName}&schemeName=${envName}`;
	} else
		api = `${process.env.API_URL}/api/river/v1/configurator/${type}${parentName ? `?parentName=${parentName}` : ''}`;
	const response = await fetch(api, {
		method: 'GET',
		//headers: {'Content-Type': 'application/json',}
	});
	if (!response.ok) {
		throw netError(response, 'при получении данных', type);
	}
	const result = await response.json();
	return result;
}
/**
 * checks existense of an entity in base (for validating old test scenarios mostly)
 * @param typ type of db entity
 * @param name name of entity
 * @param envName name of env, omittable if the object checked is itself env
 * @param group group, omittable if type of entity is not signal or sulsignal
 * @returns bool; **on request failure, throws netError that needs to be caught where this func is implemented**
 */
export async function checkExistence(
	typ: string,
	name: string,
	envName: string | null = null,
	group: string | null = null
) {
	console.debug('params of CheckExistense', typ, name, group, envName);
	let api,
		type = typ == 'Env' ? 'Scheme' : typ; //the names mismatch between front and back; 'scheme is an old name for work environment
	if (type == 'Signal' || type == 'SulSignal') {
		if (group == null) {
			throw new Error(`Не указана группа сигнала`);
		}
		if (envName == null) {
			throw new Error(`Не указано рабочее пространство`);
		}
		api = `${process.env.API_URL}/api/river/v1/configurator/${type}/exists?schemeName=${envName}&group=${group}&signal=${name}`;
	} else if (type == 'GroupOfSignals') {
		if (envName == null) {
			throw new Error(`Не указано рабочее пространство`);
		}
		api = `${process.env.API_URL}/api/river/v1/configurator/${type}/exists?schemeName=${envName}&name=${name}`;
	} else {
		api = `${process.env.API_URL}/api/river/v1/configurator/${type}/exists?name=${name}`;
	}
	const response = await fetch(api, {
		method: 'GET',
		//headers: {'Content-Type': 'application/json',}
	});
	if (!response.ok) {
		throw new Error(`Ошибка сети ${response.status}`);
	}
	const result = await response.json();
	return result;
}

/**
 * Posts entity to base. *Recommended to use **postHelper** instead*,
 * since that function, before sending, pre-formats data from forms etc to format that River API can digest.
 * postHelper can be found in utils/dataProcessingHelpers/postPatchHelpers
 * @param typ entity typ
 * @param body record with fields corresponding to this entity type format in base (TODO make proper interfaces for that)
 * @returns response read as json, usually unneeded; **on request failure, throws netError that needs to be caught where this func is implemented**
 */
export async function postEntity(typ: string, body: Object) {
	let type = typ == 'Env' ? 'Scheme' : typ; //the names mismatch between front and back; 'scheme is an old name for work environment
	const response = await fetch(
		`${process.env.API_URL}/api/river/v1/configurator/${type}`,
		{
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(body),
		}
	);

	if (!response.ok) {
		throw new Error(`Ошибка сети ${response.status}`);
	}
	const result = await response.json();
	return result;
}
/**
 * Posts entity to base. *Recommended to use **patchHelper** instead*,
 * since that function, before sending, pre-formats data from forms etc to format that River API can digest.
 * patchHelper can be found in utils/dataProcessingHelpers/postPatchHelpers
 * @param typ entity typ
 * @param body record with fields corresponding to this entity type format in base (TODO make proper interfaces for that)
 * @returns response read as json, usually unneeded; **on request failure, throws netError that needs to be caught where this func is implemented**
 */
export async function patchEntity(typ: string, body: Object) {
	let type = typ == 'Env' ? 'Scheme' : typ; //the names mismatch between front and back; 'scheme is an old name for work environment
	const response = await fetch(
		`${process.env.API_URL}/api/river/v1/configurator/${type}`,
		{
			method: 'PATCH',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(body),
		}
	);
	if (!response.ok) {
		throw new Error(`Ошибка сети ${response.status}`);
	}
	const result = await response.json();
	return result;
}
/**
 * deletes from base
 * @param typ type of db entity
 * @param name name of entity
 * @param envName name of env, omittable if the object checked is itself env
 * @param group group, omittable if type of entity is not signal or sulsignal
 * @returns void; **on request failure, throws netError that needs to be caught where this func is implemented**
 */
export async function deleteEntity(
	typ: string,
	name: string,
	envName: string | null = null,
	group: string | null = null
) {
	let api;
	let type = typ == 'Env' ? 'Scheme' : typ; //the names mismatch between front and back; 'scheme is an old name for work environment
	if (['Signal', 'SulSignal'].includes(type)) {
		if (group == null || group == undefined) {
			throw new Error(`Не указана группа сигнала`);
		}
		if (envName == null) {
			throw new Error(`Не указано рабочее пространство`);
		}
		api = `${process.env.API_URL}/api/river/v1/configurator/${type}?schemeName=${envName}&group=${group}&signal=${name}`;
	} else if (type == 'GroupOfSignals') {
		if (envName == null) {
			throw new Error(`Не указано рабочее пространство`);
		}
		api = `${process.env.API_URL}/api/river/v1/configurator/${type}?name=${name}&schemeName=${envName}`;
	} else {
		api = `${process.env.API_URL}/api/river/v1/configurator/${type}?name=${name}`;
	}
	const response = await fetch(api, {
		method: 'DELETE',
	});
	if (!response.ok) {
		throw new Error(`Ошибка сети ${response.status}`);
	}
	return;
}
