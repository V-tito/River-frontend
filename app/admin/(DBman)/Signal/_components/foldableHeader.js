import { useState } from 'react';
import headerStyles from 'styles/headerStyles.module.css';

const FoldableHeader = ({ label, children, lvl = '1' }) => {
	const [isOpen, setIsOpen] = useState(false);
	const Tag = 'h' + lvl;
	return (
		<div>
			<button
				onClick={() =>
					setIsOpen(prevIsOpen => {
						return !prevIsOpen;
					})
				}
				className={headerStyles.fold}
				style={{
					marginLeft: `${3 * (Number(lvl) - 1)}rem`,
				}}
			>
				<div className="flex flex-row">
					<div
						className={`${headerStyles.triangle} transition-transform duration-300
                ${isOpen ? 'rotate-360' : 'rotate-270'}`}
					/>
					<Tag className={headerStyles[Tag]}>{label}</Tag>
				</div>
			</button>
			{isOpen && children}
		</div>
	);
};
export default FoldableHeader;
