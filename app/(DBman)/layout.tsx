'use client';
import React, { useEffect } from 'react';
import Sidebar from '../_components/layout/sidebar';
import MainContainer from '../_components/layout/mainContainer';
import AdminSidebarUtils from '../_components/layout/adminSidebarUtils';
import { useGlobal } from '../GlobalState';
export default function AdminLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const { setNavProfile } = useGlobal();
	useEffect(() => {
		setNavProfile('admin');
	}, []);
	const { currentWS } = useGlobal();
	return (
		<>
			<Sidebar>
				<AdminSidebarUtils />
			</Sidebar>
			<MainContainer>{children}</MainContainer>
		</>
	);
}
