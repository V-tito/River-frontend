import fs from 'fs-extra';
import path from 'path';
import { detectFilenameMime } from 'mime-detect';
import { safeBasePath, getFolder, validateEnv, getPath } from '../utils';
export const config = {
	runtime: 'nodejs',
	api: {
		bodyParser: false, // Disable body parsing to handle file upload
	},
};
export async function GET(req) {
	const filename = req.query?.filename;
	const { folder, fullPath } = getPath(req);
	try {
		fs.ensureDir(safeBasePath);
		validateEnv(req);
		fs.ensureDir(folder);
		const stats = await fs.stat(fullPath);
		if (stats.isFile()) {
			const content = await fs.readFile(fullPath);
			const mime = detectFilenameMime(filename);
			return Response.status(200).setHeader('Content-Type', mime).send(content);
		} else {
			return Response.status(404).send({
				message: 'Файл не найден или поврежден',
			});
		}
	} catch (err) {
		return Response.status(500).send({
			message: err.message ?? 'Не удалось сохранить файл',
		});
	}
	// Upload logic
}
