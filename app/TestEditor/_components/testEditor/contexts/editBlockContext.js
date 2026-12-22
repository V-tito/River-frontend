import { createContext } from 'react';
/**
 * Is intended to provide script (re: a test scenario/test editor tab's content)
 * to the components that display it (currently the commandBar and SortableBar)
 */
const EditBlockContext = createContext();

function EditBlockProvider({ blockEditing, children }) {
	return (
		<EditBlockContext.Provider value={blockEditing}>
			{children}
		</EditBlockContext.Provider>
	);
}
export { EditBlockContext, EditBlockProvider };
