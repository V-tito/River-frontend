import AddFromFileModal from '../forms/addFromFileForm.js';
const EnvUpload = ({ currentEnv }) => {
	return (
		<AddFromFileModal
			currentEnv={currentEnv}
			buttonLabel="Создать рабочее пространство из файла"
		></AddFromFileModal>
	);
};
export default EnvUpload;
