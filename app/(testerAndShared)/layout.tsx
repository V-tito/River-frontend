'use client';
import React from 'react';
import Sidebar from '../_components/layout/sidebar';
import MainContainer from '../_components/layout/mainContainer';
import { useGlobal } from '../GlobalState';
import EnvToggler from './_components/layout/envToggler';
export default function AdminLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const { setNavProfile } = useGlobal();
	setNavProfile('tester');
	return (
		<>
			<Sidebar>
				<EnvToggler />
			</Sidebar>
			<MainContainer>{children}</MainContainer>
		</>
	);
}
