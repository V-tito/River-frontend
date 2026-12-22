'use client';
import React, { useEffect } from 'react';

import { useGlobal } from '../../GlobalState';

export default function AdminLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const { setNavProfile } = useGlobal();
	useEffect(() => {
		setNavProfile('tester');
	}, []);
	return <>{children}</>;
}
