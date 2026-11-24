import inputStyles from '@/styles/inputStyles.module.css';
export default function InputField({ field, register, watchers, options }) {
	return (
		<input
			id={field.id}
			className={inputStyles.input}
			placeholder={field.placeholder}
			type={field.type}
			{...register(field.id, field.validation)}
		></input>
	);
}
