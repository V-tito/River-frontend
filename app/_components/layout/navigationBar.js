'use client';
import React, { useEffect, useState } from 'react';
import styles from './navigationBar.module.css';
import Link from 'next/link';
import { useGlobal } from '../../GlobalState';
import { usePathname } from 'next/navigation';
import navConfigs from '../../_configs/navConfigs';
const NavigationBar = () => {
	const { currentWS, navProfile } = useGlobal();
	const path = usePathname();

	const [conf, setConf] = useState();
	useEffect(() => {
		const config = navConfigs[navProfile ?? 'shared'];
		console.debug('nav config', config);
		const sharedConf = navConfigs.shared;
		const jointConf = {
			common: [...sharedConf.common, ...config.common],
			envDependent: [...config.envDependent, ...sharedConf.envDependent],
		};
		console.debug('nav joint conf', jointConf);
		setConf(jointConf);
	}, []);
	if (!conf) return;
	return (
		<div className={styles.sidebar}>
			<nav className={styles.nav}>
				<ul>
					{conf.common.map(item => (
						<li
							className={`${styles.li} ${
								(item.link == path ||
									(item.link != `/` &&
										item.link != `/${navProfile}` &&
										path.includes(item.link))) &&
								styles.activeTab
							}`}
							key={item.id}
						>
							<Link href={item.link}>{item.name}</Link>
						</li>
					))}
					{currentWS != null &&
						conf.envDependent.map(item => (
							<div key={item.id}>
								<li
									className={`${styles.li} ${
										path.includes(item.link) && styles.activeTab
									}`}
								>
									<Link href={item.link}>{item.name}</Link>
								</li>
							</div>
						))}
				</ul>
			</nav>
		</div>
	);
};
export default NavigationBar;
