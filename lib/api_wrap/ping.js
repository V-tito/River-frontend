export default async function ping() {
	const params = {
		method: 'GET',
		headers: { 'Content-Type': 'application/json' },
	};
	const response = await fetch(
		`${process.env.API_URL}/api/river/v1/public/ping`,
		params
	);
	if (!response.ok) {
		throw netError(response, 'медведь упал', 'сервер');
	}
	const result = await response.json();
	return result;
}
