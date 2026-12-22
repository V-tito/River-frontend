import { useEffect, useState } from 'react';
import styles from '.styles/controlPanel.module.css';
import { useForm } from 'react-hook-form';
export default function SetElementSize({ defauult, reset_ }) {
	const { reset, resetDefaultValues, register } = useForm({
		defaultValues: { side: defauult },
	});
	useEffect(() => {
		resetDefaultValues({ side: defauult });
		reset();
	}, [defauult]);
	return (
		<div className={styles.setsize}>
			<label>
				Размер элементов
				<input
					type="number"
					{...register('side')}
					onChange={e => reset_(Number(e.target.value))}
				/>
			</label>
		</div>
	);
}
