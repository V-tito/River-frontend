import inputStyles from '@/styles/inputStyles.module.css';
export default function TextareaField({ field, register, watchers, options }) {
	return (
		<textarea
			id={field.id}
			className={inputStyles.input}
			placeholder={field.placeholder}
			{...register(field.id, field.validation)}
		></textarea>
	);
}
