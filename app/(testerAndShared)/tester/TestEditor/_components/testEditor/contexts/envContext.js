import React, { createContext } from 'react';
const EnvContext = createContext();
function EnvProvider({ envName, children }) {
	return <EnvContext.Provider value={envName}>{children}</EnvContext.Provider>;
}
export { EnvContext, EnvProvider };
