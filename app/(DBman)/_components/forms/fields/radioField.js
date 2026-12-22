import inputStyles from '@/styles/inputStyles.module.css';
export default function RadioField({ field, register, watchers }) {
	return (
		<div className={inputStyles.radioBox}>
			<div>
				<input
					type="radio"
					id={field.id}
					name={field.label}
					className={inputStyles.radio}
					value="true"
					checked={String(watchers[field.id]) == 'true'}
					{...register(field.id, field.validation)}
				/>
				{field.values[0]}
			</div>
			<div>
				<input
					type="radio"
					id={field.id}
					className={inputStyles.radio}
					name={field.label}
					value="false"
					checked={String(watchers[field.id]) == 'false'}
					{...register(field.id, field.validation)}
				/>
				{field.values[1]}
			</div>
		</div>
	);
}
