import fs from 'fs-extra';
import path from 'path';
import { validateEnv, getPath, makeErrorResponse } from '../utils';
import { NextRequest } from 'next/server';
import writeFile from 'write-file-atomic';
/**
 *
 * @param {NextRequest} req
 * @param {*} param1
 * @returns
 */
export async function POST(req, { params }) {
	const { envName, category } = await params;
	const filename = req.nextUrl.searchParams.get('filename');
	const { folder } = getPath(envName, category, filename);
	try {
		fs.ensureDir(folder);
		console.debug('started processing form');
		/*const data = await req.arrayBuffer();
			await writeFile(fullPath, data);*/
		/*const form = new IncomingForm();
		console.debug('inited form');
		form.keepExtensions = true;
		console.debug('inited form extensions');
		form.on('fileBegin', (formName, file) => {
			// accessible here
			// formName the name in the form (<input name="thisname" type="file">) or http filename for octetstream
			// file.originalFilename http filename or null if there was a parsing error
			// file.newFilename generated hexoid or what options.filename returned
			// file.filepath default pathname as per options.uploadDir and options.filename
			// file.filepath = CUSTOM_PATH // to change the final path
			file.newFilename = 'rivertmp' + crypto.randomUUID();
			file.filepath = path.join(folder, file.newFilename);
		});
		//
		const [fields, files] = await form.parse(req);*/
		const formData = await req.formData();
		const file = formData.get('file');
		const bytes = await file.arrayBuffer();
		const buffer = Buffer.from(bytes);
		const newPath = path.join(folder, file.name);
		console.debug('new path', newPath);
		writeFile(newPath, buffer, err => {
			if (err) {
				return makeErrorResponse(
					500,
					`Не удалось сохранить файл ${file.originalFilename}`
				);
			}
		});
		const dir = path.dirname(folder);
		console.debug('dir', dir);
		const dirFd = await fs.open(dir, 'r+');
		await fs.fsync(dirFd);
		await fs.close(dirFd);
		console.debug('renamed');
		return Response.json({ message: 'файл(ы) загружен(ы)' });
	} catch (err) {
		return makeErrorResponse(500, err.message ?? 'Не удалось сохранить файл');
	}
}
export async function GET(req, { params }) {
	const { envName, category } = await params;
	const filename = req.nextUrl.searchParams.get('filename');
	const getpath = getPath(envName, category, filename);
	if (getpath?.status) return getpath;
	const { folder, fullPath } = getpath;
	const venv = await validateEnv(envName);
	if (venv) return venv;
	fs.ensureDir(folder);
	const stats = await fs.stat(fullPath);
	if (stats.isDirectory()) {
		const files = await fs.readdir(fullPath, { withFileTypes: true });
		const filesFiltered = files.filter(entry => entry.isFile());
		return Response.json({
			type: 'directory',
			files: filesFiltered,
		});
	} else if (stats.isFile()) {
		return Response.json({ type: 'file' });
	} else {
		return makeErrorResponse(404, 'Файл не найден или поврежден');
	}
}
export async function DELETE(req, { params }) {
	const { envName, category } = await params;
	const filename = req.nextUrl.searchParams.get('filename');
	const { fullPath } = getPath(envName, category, filename);
	await validateEnv(envName);
	fs.unlinkSync(fullPath);
	return Response.json({ status: 'файл удален' });
}
