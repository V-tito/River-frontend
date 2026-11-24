import React, { createContext } from 'react';
/**
 * Provides context for db management forms which are buried deep within DataView. Is needed bc 
* the most logical place to calc this context is top of the page itself (it includes page-dependent configs 
* and data that should be fetched from db as seldom as possible)
* should include fields:
 * - **defaultPrototype** - default prototype for the type of entity this page deals with (is defined either on top of the page or in separate js in nearest _utils)
- **afterSubmit** - an action to perform after sending data, essentially should update page 'data' state with actual db data
- **parentNames** - TODO interface for it, record with list of names for groups, TestBoards and sul, needed for rendering form select fields
- **preprocessPrototype** - mostly for alter(patch) forms, converts entry received from db api 
to one fitting for form rendering (mostly, parent fields in signals go from {id,name} to name, 
also may substitute in some default number values if the fields are undef in the prototype). 
FIXME: may be redundant as rendering cards requires solving similar problem
- **currentWS** - current workspace, needed for sending data on api
 */
const formContext = createContext();
/**
 * Provides context for db management forms which are buried deep within DataView. Is needed bc 
 * the most logical place to calc this context is top of the page itself (it includes page-dependent configs 
 * and data that should be fetched from db as seldom as possible)
 * @param {*} param0 includes fields:
 * - **defaultPrototype** - default prototype for the type of entity this page deals with (is defined either on top of the page or in separate js in nearest _utils)
- **afterSubmit** - an action to perform after sending data, essentially should update page 'data' state with actual db data
- **parentNames** - TODO interface for it, record with list of names for groups, TestBoards and sul, needed for rendering form select fields
- **preprocessPrototype** - mostly for alter(patch) forms, converts entry received from db api 
to one fitting for form rendering (mostly, parent fields in signals go from {id,name} to name, 
also may substitute in some default number values if the fields are undef in the prototype). 
FIXME: may be redundant as rendering cards requires solving similar problem
- **currentWS** - current workspace, needed for sending data on api
 * @returns context provider to wrap the page content with
 */
export default function FormContextProvider({
	defaultPrototype,
	afterSubmit,
	parentNames = null,
	preprocessPrototype = p => {
		const res = p;
		if ('id' in res) delete res.id;
		return res;
	},
	currentWS,
	children,
}) {
	return (
		<formContext.Provider
			value={{
				defaultPrototype,
				afterSubmit,
				parentNames,
				preprocessPrototype,
				currentWS,
			}}
		>
			{children}
		</formContext.Provider>
	);
}
export { formContext, FormContextProvider };
