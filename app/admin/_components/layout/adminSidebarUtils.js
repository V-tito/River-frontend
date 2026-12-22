import { useEffect, useState } from 'react';
import styles from './adminUtils.module.css';
import EnvDownload from './envDownload';
import EnvUpload from './envUpload';
import { useGlobal } from '@/app/GlobalState';
const AdminSidebarUtils = () => {
	const { currentWS } = useGlobal();
	const [label, setLabel] = useState();
	const [rendering, setRendering] = useState(true);
	useEffect(() => {
		setLabel(currentWS == null ? 'не задана' : currentWS.name);
		setRendering(false);
	}, [currentWS]);
	return (
		<div>
			<div className={styles.currentEnv}>
				<p>Текущее рабочее пространство: {label}</p>
			</div>
			{!rendering && currentWS && (
				<EnvDownload currentWS={currentWS.name}></EnvDownload>
			)}
			<EnvUpload></EnvUpload>
		</div>
	);
};
export default AdminSidebarUtils;
