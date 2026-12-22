import { createContext } from 'react';

const MouseContext = createContext();

function MouseProvider({
	isHovered,
	setIsHovered,
	commandInExecution,
	setCommandInExecution,
	children,
}) {
	return (
		<MouseContext.Provider
			value={{
				isHovered,
				setIsHovered,
				commandInExecution,
				setCommandInExecution,
			}}
		>
			{children}
		</MouseContext.Provider>
	);
}
export { MouseContext, MouseProvider };
