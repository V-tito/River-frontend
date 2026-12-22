'use client';
import EnvDownload from './envDownload';
import EnvUpload from './envUpload';
const AdminSidebarUtils = ({ envName }) => {
	return (
		<div>
			{envName && <EnvDownload currentWS={envName} />}
			<EnvUpload />
		</div>
	);
};
export default AdminSidebarUtils;
