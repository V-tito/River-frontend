import ItemCard from './itemCard';
import AddCard from './addCard';
import React from 'react';
import styles from './cards.module.css';
import PropTypes from 'prop-types';
import configs from './configs';

const DataCards = ({ type, data, label, prototype = {} }) => {
	const config = configs[type];
	return (
		<div className={styles.container}>
			<div className={styles.cardsGrid}>
				{data.length > 0
					? data.map(item =>
							item ? (
								<ItemCard
									key={item.name}
									type={type}
									item={item}
									config={config}
								></ItemCard>
							) : (
								''
							)
						)
					: null}
				{type == 'Sul' && data.length > 0 ? null : (
					<AddCard type={type} prototype={prototype}></AddCard>
				)}
			</div>
		</div>
	);
};
DataCards.propTypes = {
	kind: PropTypes.string,
	data: PropTypes.arrayOf(
		PropTypes.shape({
			name: PropTypes.string,
			description: PropTypes.string,
		})
	),
};
export default DataCards;
