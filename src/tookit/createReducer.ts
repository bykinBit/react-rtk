function createReducer(initialState: any, handlers: any) {
    return function reducer(state = initialState, action: any) {
        const handler = handlers[action.type];
        if (handler) {
            return handler(state, action);
        }
        return state;
    }
}
export default createReducer;