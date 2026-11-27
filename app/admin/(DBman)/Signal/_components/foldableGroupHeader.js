import { useState } from 'react';
import headerStyles from 'styles/headerStyles.module.css';

const FoldableGroupHeader = ({ name, sul = false, children }) => {
	const [isOpen, setIsOpen] = useState(false);
	return (
		<div>
			<button
				onClick={() => setIsOpen(prevIsOpen => !prevIsOpen)}
				className={headerStyles.fold}
			>
				<div className="flex flex-row">
					<div
						className={`${headerStyles.triangle} transition-transform duration-300
                ${isOpen ? 'rotate-360' : 'rotate-270'}`}
					/>
					<h1 className={headerStyles.sectionHeader}>
						Список сигналов {sul && 'СУЛ '}группы {name}:
					</h1>
				</div>
			</button>
			{children}
		</div>
	);
};
export default FoldableGroupHeader;
