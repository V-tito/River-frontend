import headerStyles from '@/styles/headerStyles.module.css';

import LogListWithHighlights from './logListWithHighlights';

const LogView = ({ results, formatter, className = '' }) => {
	return (
		<div className={className}>
			<header className={headerStyles.modalHeader}>
				Результат выполнения:
			</header>
			<LogListWithHighlights
				results={results}
				formatter={formatter}
			></LogListWithHighlights>
		</div>
	);
};
export default LogView;
