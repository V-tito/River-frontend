'use client';
import React from 'react';
import styles from './cards.module.css';
import buttonStyles from '@/styles/buttonStyles.module.css';
import headerStyles from '@/styles/headerStyles.module.css';
import PropTypes from 'prop-types';
import ConfirmDeleteInDB from '../../confirmDeleteInDB';
import ManageEntityForm from '../../forms/manageEntityForm';
import PopupForm from '@/app/_components/popups/popupForm';

/**
 * renders a single item card in dataView
 * @param {*} param0 has fields:
 * - **type** - one of db entities of interface entityTypes. TODO add TS and interface checks to these things.
 * - **item** - the data to be displayed
 * - **config** - one of json configs, corresponding to the type. contains data for rendering.
 * idk if there's a difference whether it's imported here or a level above.
 * @returns card
 */
const ItemCard = ({ type, item, config }) => {
	return (
		<div className={styles.card}>
			<h1 className={headerStyles.modalHeader}>{item.name}</h1>
			{config['features'].map(feat =>
				feat.long ? (
					<div key={feat.id}>
						<p className={styles.feature}>{feat.label}</p>
						<span className={styles.longFeat}>{item[feat.id]}</span>
					</div>
				) : (
					<p key={feat.id}>
						<span className={styles.feature}>{feat.label}</span>
						<span>
							{typeof item[feat.id] === 'object' && item[feat.id] !== null
								? item[feat.id].name
								: item[feat.id]}
						</span>
					</p>
				)
			)}
			{'types' in config && (
				<div className={styles.types}>
					{config['types'].map(type_ => (
						<div
							key={type_.id}
							className={`${styles.type} ${
								item[type_.id] ? styles.true : styles.false
							}`}
						>
							{type_.alias[item[type_.id]]}
						</div>
					))}
				</div>
			)}
			<span className={styles.description}>{item.description}</span>
			<div className={buttonStyles.buttons}>
				<PopupForm buttonLabel={'Изменить'}>
					<ManageEntityForm
						table={type}
						typ="patch"
						prototype={item}
					></ManageEntityForm>
				</PopupForm>
				<ConfirmDeleteInDB
					target={{
						type: type,
						name: item.name,
						group: item?.parentGroup,
					}}
				/>
			</div>
			<PopupForm buttonLabel={'Создать копию'}>
				<ManageEntityForm
					table={type}
					typ="post"
					prototype={item}
				></ManageEntityForm>
			</PopupForm>
		</div>
	);
};
ItemCard.propTypes = {
	type: PropTypes.string,
	item: PropTypes.shape({
		name: PropTypes.string,
		description: PropTypes.string,
	}),
};
export default ItemCard;
