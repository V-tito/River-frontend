'use client';
//import //logger from "..///logger";
import React, { createContext, useContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { checkExistence } from '@/lib/api_wrap/configAPI';
const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
	const [navProfile, setNavProfile] = useState(() => {
		if (typeof window !== 'undefined') {
			try {
				const stored = localStorage.getItem('navProfile');
				if (stored) {
					return JSON.parse(stored);
				}
			} catch (err) {
				return null;
			}
		}
	});
	const [pollingError, setPollingError] = useState(null);
	const [envOn, setEnvOn] = useState(null);
	const [serverOn, setServerOn] = useState(null);
	/**@todo make sure i only use name everywhere and change this to storing only name (it stores id now, which is a massive rudiment from early dev) */
	const [currentWS, setCurrentWS] = useState(() => {
		if (typeof window !== 'undefined') {
			try {
				const storedScheme = localStorage.getItem('currentWS');
				if (storedScheme) {
					const parsedScheme = JSON.parse(storedScheme);
					const exists = checkExistence('Scheme', parsedScheme.name);
					if (exists) return parsedScheme;
					else return null;
				}
			} catch (err) {
				return null;
			}
		}
	});

	useEffect(() => {
		if (currentWS !== null) {
			localStorage.setItem('currentWS', JSON.stringify(currentWS));
		}
	}, [currentWS]);
	useEffect(() => {
		if (navProfile !== null) {
			localStorage.setItem('navProfile', JSON.stringify(navProfile));
		}
	}, [navProfile]);
	useEffect(() => {
		setPollingError(null);
	}, []);

	return (
		<GlobalContext.Provider
			value={{
				currentWS,
				setCurrentWS,
				pollingError,
				setPollingError,
				navProfile,
				setNavProfile,
				envOn,
				setEnvOn,
			}}
		>
			{children}
		</GlobalContext.Provider>
	);
};
GlobalProvider.propTypes = {
	children: PropTypes.node,
};
export const useGlobal = () => {
	return useContext(GlobalContext);
};
