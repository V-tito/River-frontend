import fs from 'fs-extra';

import { safeBasePath, getFolder } from '../utils';
export async function POST(req) {
	try {
		const folder = getFolder(req);
		const oldName = req.query.oldName ?? '';
		const oldPath = `${folder}/${oldName}`;
		const newName = req.query.newName ?? '';
		const newPath = `${folder}/${newName}`;
		// Security: Prevent path traversal
		console.debug('triggered endpoint');
		if (!oldPath.startsWith(safeBasePath)) {
			return Response.status(403).json({ message: 'Нет доступа' });
		}
		fs.ensureDir(folder);
		fs.rename(oldPath, newPath, err => {
			if (err) {
				Response.status(500).json({ message: 'Не удалось сохранить файл' });
				return;
			}
		});
		Response.status(200).json({ message: 'файл переменован' });
		// Upload logic
	} catch (error) {
		console.debug('error', error.message);
		Response.status(404).json(error.message);
	}
}
