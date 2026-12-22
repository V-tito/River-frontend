import inputStyles from '@/styles/inputStyles.module.css';
export default function SelectField({ field, register, watchers, options }) {
	return (
		<select
			className={inputStyles.select}
			id={field.id}
			{...register(field.id, field.validation)}
		>
			<option className={inputStyles.option} value={''}>
				Выберите элемент...
			</option>
			{options.map(item => (
				<option className={inputStyles.option} key={item} value={item}>
					{item}
				</option>
			))}
		</select>
	);
}
