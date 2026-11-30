import fs from 'fs-extra';
import { makeErrorResponse } from '../utils';
import { safeBasePath, getFolder } from '../utils';
export async function POST(req) {
	try {
		const folder = getFolder(req);
		if (folder?.status) return folder;
		const oldName = req.nextUrl.searchParams.get('oldName');
		const oldPath = oldName ? `${folder}/${oldName}` : `${folder}`;
		const newName = req.nextUrl.searchParams.get('newName');
		const newPath = newName ? `${folder}/${newName}` : `${folder}`;
		// Security: Prevent path traversal
		console.debug('triggered endpoint');
		if (!oldPath.startsWith(safeBasePath)) {
			return makeErrorResponse(403, 'Нет доступа');
		}
		fs.ensureDir(folder);
		fs.rename(oldPath, newPath, err => {
			if (err) {
				return makeErrorResponse(500, 'Не удалось сохранить файл');
			}
		});
		return Response.json({ message: 'файл переменован' });
		// Upload logic
	} catch (error) {
		console.debug('error', error.message);
		return makeErrorResponse(404, error.message);
	}
}
