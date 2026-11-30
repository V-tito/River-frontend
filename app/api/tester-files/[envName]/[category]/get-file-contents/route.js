import fs from 'fs-extra';
import path from 'path';
import { detectFilenameMime } from 'mime-detect';
import {
	safeBasePath,
	validateEnv,
	getPath,
	makeErrorResponse,
} from '../utils';

export async function GET(req, { params }) {
	try {
		const { envName, category } = await params;
		const filename = req.nextUrl.searchParams.get('filename');
		const getpath = getPath(envName, category, filename);
		if (getpath?.status) return getpath;
		const { folder, fullPath } = getpath;
		fs.ensureDir(safeBasePath);
		const venv = await validateEnv(envName);
		if (venv) return venv;
		fs.ensureDir(folder);
		const stats = await fs.stat(fullPath);
		console.debug('stats', stats, 'fullPath', fullPath);
		if (stats.isFile()) {
			const content = await fs.readFile(fullPath);
			const mime = detectFilenameMime(filename);
			const headers = new Headers({ 'Content-Type': mime });
			return new Response(content, { headers });
		} else {
			return makeErrorResponse(404, 'Файл не найден или поврежден');
		}
	} catch (err) {
		return makeErrorResponse(500, err.message ?? 'Не удалось сохранить файл');
	}
	// Upload logic
}
