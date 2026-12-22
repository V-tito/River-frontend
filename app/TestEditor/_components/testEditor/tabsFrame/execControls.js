import { FastForward, StopCircle } from '@deemlol/next-icons';
import tabStyles from './tabHeaderStyles.module.css';

function ExecControl({ onClick, disabled, children, title }) {
	return (
		<button
			className={tabStyles.execButton}
			disabled={disabled}
			title={title}
			onClick={onClick}
		>
			{children}
		</button>
	);
}
export default function ExecControls({ runAll, stopAll, execBlock }) {
	return (
		<>
			<ExecControl disabled={execBlock} title="Выполнить все" onClick={runAll}>
				<FastForward></FastForward>
			</ExecControl>
			<ExecControl onClick={stopAll} title="Остановить все">
				<StopCircle></StopCircle>
			</ExecControl>
		</>
	);
}
