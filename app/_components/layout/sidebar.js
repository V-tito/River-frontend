'use client';
import React from 'react';
import EnvToggler from './envToggler';
import styles from './sidebar.module.css';
import NavigationBar from './navigationBar';
import ErrorIndicatorBar from './errorIndicatorBar';
import { useGlobal } from '@/app/GlobalState';
import PropTypes from 'prop-types';
import AdminSidebarUtils from '../_components/layout/adminSidebarUtils';
import SetCurrentWSForm from './setCurrentWSForm';
//import AdminSidebarUtils from '@/app/admin/(DBman)/_components/layout/adminSidebarUtils';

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
const Sidebar = () => {
	const { pollingError, navProfile, currentWS, inDBman } = useGlobal();
	const [envName, setEnvName] = useState();
	useEffect(() => {
		setEnvName(currentWS == null ? 'не задано' : currentWS.name);
	}, [currentWS]);
	return (
		<aside className={styles.sidebar}>
			<NavigationBar />
			<EnvToggler />
			<ErrorIndicatorBar err={pollingError} />
			<SetCurrentWSForm />
			{inDBman && <AdminSidebarUtils envName={envName} />}
		</aside>
	);
};
//{navProfile=='admin'&&<AdminSidebarUtils currentWS={currentWS} />}
//{navProfile=='tester'&&<AdminSidebarUtils currentWS={currentWS} />}

Sidebar.propTypes = {
	children: PropTypes.node,
};

export default Sidebar;
