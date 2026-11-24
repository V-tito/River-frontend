import React, { useState } from 'react';
import { Save } from '@deemlol/next-icons';
import FlexMenuButton from '@/components/templateComponents/buttons/flexMenuButton';
import PopupControlled from '@/components/templateComponents/popupControlled';
export default function SaveButton({ saveConf }) {
	const [displayMessage, setDisplay] = useState(false);
	return (
		<>
			<FlexMenuButton
				buttonTitle="Сохранить"
				buttonLabel={<Save />}
				onClick={() => {
					saveConf();
					setDisplay(true);
				}}
			/>
			<PopupControlled
				open={displayMessage}
				setOpen={setDisplay}
				label="Сохранено"
			>
				<p>Сохранено!</p>
			</PopupControlled>
		</>
	);
}
