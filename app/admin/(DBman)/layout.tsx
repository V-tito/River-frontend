import React from 'react';
import Sidebar from '../../_components/layout/sidebar';
import MainContainer from '../../_components/layout/mainContainer';
import AdminSidebarUtils from './_components/layout/adminSidebarUtils';
import { useGlobal } from '@/app/GlobalState';
export default function DBmanLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const { currentWS } = useGlobal();
	return (
		<>
			<Sidebar>
				<AdminSidebarUtils currentWS={currentWS} />
			</Sidebar>
			<MainContainer>{children}</MainContainer>
		</>
	);
}
