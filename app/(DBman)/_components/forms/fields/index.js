import SelectField from './selectField';
import RadioField from './radioField';
import TextareaField from './textareaField';
import InputField from './inputField';
const fields = {
	select: SelectField,
	radio: RadioField,
	textarea: TextareaField,
	text: InputField,
	string: InputField,
	number: InputField,
};
export default fields;
