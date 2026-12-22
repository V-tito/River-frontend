import type { Metadata } from 'next';
import React from 'react';
//import { Geist, Geist_Mono } from "next/font/google";
import './globals.css';
import { GlobalProvider } from './GlobalState';
import styles from './layout.module.css';
import Sidebar from './_components/layout/sidebar';
import MainContainer from './_components/layout/mainContainer';
import { useGlobal } from './GlobalState';
/*const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});*/

export const metadata: Metadata = {
	title: 'River Project',
	description: 'Программа тестирования СУЛ',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="ru">
			<body>
				<GlobalProvider>
					<div className={styles.wrapper}>
						<Sidebar />

						<MainContainer>{children}</MainContainer>
					</div>
				</GlobalProvider>
			</body>
		</html>
	);
}
