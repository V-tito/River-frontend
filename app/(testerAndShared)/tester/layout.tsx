'use client';
import React from 'react';

import { useGlobal } from '../../GlobalState';

export default function AdminLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const { setNavProfile } = useGlobal();
	setNavProfile('tester');
	return <>{children}</>;
}
