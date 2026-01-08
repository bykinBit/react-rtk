import createAction from "./createAction";
import createReducer from "./createReducer";
function getType(name: string, actionKey: string) {
    return `${name}/${actionKey}`;
}
function createSlice(options: any) {
    const { name, initialState, reducers } = options;
    const actions: any = {};
    const prefixReducers: any = {};
    Object.keys(reducers).forEach((key) => {
        let type = getType(name, key);
        actions[key] = createAction(type);
        prefixReducers[type] = reducers[key]
    })
    const reducer = createReducer(initialState, prefixReducers);
    return {
        actions,
        reducer
    }
}
export default createSlice;