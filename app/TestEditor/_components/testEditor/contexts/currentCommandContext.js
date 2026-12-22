import { createContext } from 'react';
/**
 * Is intended to provide script (re: a test scenario/test editor tab's content)
 * to the components that display it (currently the commandBar and SortableBar)
 */
const CurrentCommandContext = createContext();

function CurrentCommandProvider({ current, children }) {
	return (
		<CurrentCommandContext.Provider value={current}>
			{children}
		</CurrentCommandContext.Provider>
	);
}
export { CurrentCommandContext, CurrentCommandProvider };
