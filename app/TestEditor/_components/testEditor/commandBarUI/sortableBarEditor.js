'use client';

import PropTypes from 'prop-types';
import React, { useState } from 'react';
import BarContextProvider from './DBVaultContextProvider';
import { DragDropProvider } from '@dnd-kit/react';
import { useSortable } from '@dnd-kit/react/sortable';
import buttonStyles from '@/styles/buttonStyles.module.css';
import CommandBar from './commandBar';
import { useCommandHooks } from '@/lib/hooks/editorTabHooks/useCommandHooks';

const SortableBar = ({ script, setScript, id, index, blockEditing }) => {
	const { ref } = useSortable({ id, index });
	return (
		<li ref={ref}>
			<CommandBar
				script={script}
				setScript={setScript}
				index={index}
			></CommandBar>
		</li>
	);
};
const SortableBarEditor = ({
	script,
	setScript,
	setErrorIDs,
	setError,
	envName,
}) => {
	const { addCommandToScript } = useCommandHooks(setScript, envName);
	console.info('mounted SortableBarEditor component');
	const [version, setVersion] = useState(0);
	return (
		<BarContextProvider setError={setError}>
			<ul>
				<DragDropProvider
					key={version}
					onDragEnd={event => {
						if (event.canceled) return;
						const { source } = event.operation;
						const { initialIndex, index } = source;
						if (initialIndex !== index) {
							setScript(items => {
								const newData = [...items];
								const [removed] = newData.splice(initialIndex, 1);
								newData.splice(index, 0, removed);
								return newData;
							});
							setErrorIDs(prev =>
								prev.map(item =>
									item == initialIndex
										? index
										: initialIndex > index
											? (item >= index) & (item < initialIndex)
												? item + 1
												: item
											: (item > initialIndex) & (item <= index)
												? item - 1
												: item
								)
							);
							setVersion(prev => prev + 1);
						}
						//
					}}
				>
					{script.length > 0
						? script.map((item, i) => (
								<SortableBar
									key={i}
									id={i}
									index={i}
									script={script}
									setScript={setScript}
								></SortableBar>
							))
						: ''}
				</DragDropProvider>
			</ul>
			<button
				className={`${buttonStyles.button} ${buttonStyles.menuButton} w-full`}
				onClick={e => addCommandToScript(script.length)}
			>
				Добавить
			</button>
		</BarContextProvider>
	);
};
SortableBarEditor.propTypes = {
	errorIDs: PropTypes.array,
	script: PropTypes.array,
	setScript: PropTypes.func,
	setError: PropTypes.func,
};

export default SortableBarEditor;
