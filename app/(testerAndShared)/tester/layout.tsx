import React from 'react';

import { useGlobal } from '../../GlobalState';

export default function AdminLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const { setNavConf } = useGlobal();
	setNavConf('tester');
	return <>{children}</>;
}
