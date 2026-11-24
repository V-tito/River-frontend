'use client';
import SetCurrentWSForm from '../_components/setCurrentWSForm';
import React from 'react';
import headerStyles from '@/styles/headerStyles.module.css';
const Home = () => {
	return (
		<div>
			<h1 className={headerStyles.mainHeader}>
				Программа тестирования СУЛ &quot;Река&quot;
			</h1>
			<SetCurrentWSForm></SetCurrentWSForm>
		</div>
	);
};
export default Home;
