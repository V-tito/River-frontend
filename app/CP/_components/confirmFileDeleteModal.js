import React from 'react';
import ConfirmDeleteModal from '../../_components/confirmDeleteModal';
import { deleteFile } from '@/lib/api_wrap/testerFilesAPI/fileAPI';
import { useGlobal } from '@/app/GlobalState';
import { Trash } from '@deemlol/next-icons';
/**
 * deletes file from vault (rn used on cps mostly).
 * potential problem may arise with this definition of delFunc (see below)
 * @param {*} param0 fields:
 * - *fileCategory* - category of file (aka its subfolder in vault)
 * - *fname* - file to be deleted
 * - *deleteFunc* - if undef, deleteFile from api wrap will be used
 * - *refresh* - action to perform after successful removal (needs to update dataView state in accordance with actual db data, so usually would be a fetch-and-set from base)
 */
const ConfirmFileDeleteModal = ({
	fileCategory,
	fname,
	deleteFunc = null,
	afterDel = window.location.reload(),
}) => {
	const { currentWS } = useGlobal();
	return (
		<ConfirmDeleteModal
			delFunc={
				deleteFunc ??
				(async () => {
					await deleteFile(fileCategory, currentWS.name, fname);
				})
			}
			refresh={afterDel}
			message="Удалить файл?"
			buttonLabel={<Trash />}
		/>
	);
};

export default ConfirmFileDeleteModal;
