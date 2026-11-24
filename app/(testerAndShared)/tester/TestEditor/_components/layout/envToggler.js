import styles from '@/components/forStatePages/envToggler.module.css';
import buttonStyles from '@/styles/buttonStyles.module.css';
import { toggleEnv } from '@/utils/api_wrap/protocol';
import { useGlobal } from '@/app/GlobalState';
import StateIndicator from '../../../../../components/forStatePages/stateIndicator';

const EnvToggler = () => {
	const { currentWS, envOn, setEnvOn } = useGlobal();
	const controlStyle = `${buttonStyles.button} ${buttonStyles.buttonFlex} ${buttonStyles.menuButton}`;
	return (
		<div className={`${styles.schemeControls}`}>
			<button
				label={'Включить опрос'}
				onClick={async e => {
					await toggleEnv(currentWS.name);
					setEnvOn(true);
				}}
				className={controlStyle}
			>
				{'Включить опрос'}
			</button>
			<button
				label={'Выключить опрос'}
				onClick={async e => {
					await toggleEnv(currentWS.name, false);
					setEnvOn(false);
				}}
				className={controlStyle}
			>
				{'Выключить опрос'}
			</button>
			<StateIndicator
				on={envOn}
				turnedOnStatusName={'Опрос запущен'}
				turnedOffStatusName={'Опрос отключен'}
				unknownStatusName={'Cостояние опроса неизвестно'}
			></StateIndicator>
		</div>
	);
};
export default EnvToggler;
