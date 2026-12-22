import React, { createContext } from 'react';
/**
 * is used in commandBar for render (colors the bar red). the error ids themselves are used also in log, so
 * @todo lift this one up and make error ids independent from editorTabs (the idea rn is to make a separate metadata manager
 * for data collected during execution and used for rendering)
 */
const ErrorIDsContext = createContext();
/**
 * is used in commandBar for render (colors the bar red). the error ids themselves are used also in log, so
 * @todo lift this one up and make error ids independent from editorTabs (the idea rn is to make a separate metadata manager
 * for data collected during execution and used for rendering)
 */
function ErrorIDsProvider({ errorIDs, setErrorIDs, children }) {
	return (
		<ErrorIDsContext.Provider value={{ errorIDs, setErrorIDs }}>
			{children}
		</ErrorIDsContext.Provider>
	);
}
export { ErrorIDsContext, ErrorIDsProvider };
