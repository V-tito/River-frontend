import styles from './adminUtils.module.css';
import EnvDownload from './envDownload';
import EnvUpload from './envUpload';
const AdminSidebarUtils = ({ currentWS }) => {
	return (
		<div>
			<div className={styles.currentEnv}>
				<p>
					Текущее рабочее пространство:{' '}
					{currentWS == null ? 'не задана' : currentWS.name}
				</p>
			</div>
			{currentWS && <EnvDownload currentWS={currentWS.name}></EnvDownload>}
			<EnvUpload></EnvUpload>
		</div>
	);
};
export default AdminSidebarUtils;
