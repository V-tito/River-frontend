import React, { useEffect, useState } from 'react';
import styles from 'styles/controlPanel.module.css';
import { getBackground } from '@/lib/api_wrap/testerFilesAPI/fileAPI';
function StyledGrid({ noConf, style, envName, children }) {
	const [back, setBack] = useState('');
	const [dims, setDims] = useState({});
	const resetback = async backname => {
		let back;
		if (backname) {
			try {
				back = await getBackground(envName, backname);
			} catch (err) {
				back = null;
			}
		}
		setBack(back ? 'url(' + back + ')' : '');
	};

	const resetDimensions = (w, h) => {
		setDims(
			w && h
				? {
						width: w + 'px',
						height: h + 'px',
						backgroundSize: w + 'px ' + h + 'px',
					}
				: {}
		);
	};
	useEffect(() => {
		console.debug('triggered resetback effect');
		if (style?.background) resetback(style.background);
		else setBack('');
	}, [style]);
	useEffect(() => {
		console.debug('triggered resetdims effect');
		if (style?.width && style?.height)
			resetDimensions(style.width, style.height);
	}, [style?.width, style?.height]);
	useEffect(() => {
		if (noConf) {
			setBack(null);
			setDims({
				width: 500,
				height: 500,
				backgroundSize: 500 + 'px ' + 500 + 'px',
			});
		}
	}, [noConf]);

	return (
		<div
			className={styles.grid}
			style={{ ...dims, backgroundImage: back, position: 'relative' }}
		>
			{children}
		</div>
	);
}
export default StyledGrid;
