import React from 'react';
import Sidebar from '../../_components/layout/sidebar';
import MainContainer from '../../_components/layout/mainContainer';
export default function HomepageLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<>
			<Sidebar />
			<MainContainer>{children}</MainContainer>
		</>
	);
}
