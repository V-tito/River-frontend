'use client';
import React from 'react';
import styles from './leftSidebar.module.css';
import NavigationBar from './navigationBar';
import ErrorIndicatorBar from './navAndTrivial/errorIndicatorBar';
import { useGlobal } from '../app/GlobalState';
import PropTypes from 'prop-types';

/**
 * so, the intended use is: put it in layout, inside it put layout-specific sidebar stuff, near put main.
 * unfortunately, it's this or have this sidebar parse its path to render needed page-specific things.
 * see, say,  ../admin/(DBman)/layout.tsx
 * @example
 * function AdminLayout ({children}) {
 * return <div>
 * 	<Sidebar>
 * 		<SpecificAdminSidebarComponent/>
 * 	</Sidebar>
 * 	<div className={layoutStyles.main}>
 * 		{children}
 * 	</div>
 * </div>
 * }
 * @param {*} param0 children
 */
const Sidebar = ({ children }) => {
	const { pollingError } = useGlobal();
	return (
		<aside className={styles.sidebar}>
			<NavigationBar />
			{children}
			<ErrorIndicatorBar err={pollingError}></ErrorIndicatorBar>
		</aside>
	);
};

Sidebar.propTypes = {
	children: PropTypes.node,
};

export default Sidebar;
