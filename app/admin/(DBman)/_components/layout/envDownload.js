'use client';
import DownloadButton from './downloadButton';
import getEnvConf from '@/utils/api_wrap/envConfAPI';
import DownloadButton from '../../../../_components/fsControls/downloadButton';

/**
 * Exports current env.
 * @todo*Need to keep getEnvConf up-to-date, as i dislike how this part of api is designed, so it's likely to be changed.*
 * @param {*} param0 expects one field **env** which is the name of the env to get config file for (usually current env)
 * @returns button with rename popup in which, after confirmation, download starts.
 */
const EnvDownload = ({ currentWS }) => {
	const save = async () => {
		return await getEnvConf(currentWS);
	};
	return (
		<DownloadButton
			fetchFormData={save}
			initName={`env-config-${currentWS}.xml`}
			label="Получить конфигурационный файл рабочего пространства"
		></DownloadButton>
	);
};
export default EnvDownload;
