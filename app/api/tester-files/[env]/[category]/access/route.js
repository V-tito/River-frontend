import fs from 'fs-extra';
import { IncomingForm } from 'formidable';
import path from 'path';
import { validateEnv, getPath } from '../utils';
export const config = {
	runtime: 'nodejs',
	api: {
		bodyParser: false, // Disable body parsing to handle file upload
	},
};

export async function POST(req, { params }) {
	const { envName, category } = await params;
	const filename = req.nextUrl.searchParams.get('filename');
	const { folder } = getPath(envName, category, filename);
	try {
		fs.ensureDir(folder);
		console.debug('started processing form');
		/*const data = await req.arrayBuffer();
			await writeFile(fullPath, data);*/
		const form = new IncomingForm();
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
		const [fields, files] = await form.parse(req);
		console.debug('no err parsing');
		console.debug('files', files.file);

		// Move the file to the desired location
		for (const file of files.file) {
			const oldPath = file.filepath;
			console.debug('ol path', oldPath);
			const newPath = path.join(folder, file.originalFilename);
			console.debug('new path', newPath);
			fs.rename(oldPath, newPath, err => {
				if (err) {
					return new Response({
						status: 500,
						message: `Не удалось сохранить файл ${file.originalFilename}`,
					});
				}
			});
		}
		const dir = path.dirname(folder);
		console.debug('dir', dir);
		const dirFd = await fs.open(dir, 'r+');
		await fs.fsync(dirFd);
		await fs.close(dirFd);
		console.debug('renamed');
		return Response.json({ message: 'файл(ы) загружен(ы)' });
	} catch (err) {
		return new Response({
			status: 500,
			message: err.message ?? 'Не удалось сохранить файл',
		});
	}
}
export async function GET(req, { params }) {
	const { envName, category } = await params;
	const filename = req.nextUrl.searchParams.get('filename');
	const { folder, fullPath } = getPath(envName, category, filename);

	await validateEnv(envName);
	fs.ensureDir(folder);
	const stats = await fs.stat(fullPath);
	if (stats.isDirectory()) {
		const files = await fs.readdir(fullPath, { withFileTypes: true });
		const filesFiltered = files.filter(entry => entry.isFile());
		return Response.status(200).json({
			type: 'directory',
			files: filesFiltered,
		});
	} else if (stats.isFile()) {
		return Response.status(200).json({ type: 'file' });
	} else {
		return new Response({
			status: 404,
			message: 'Файл не найден или поврежден',
		});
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
