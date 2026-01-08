function createAction(type: string, preparePayload?: (payload: any) => any) {
    function actionCreator(payload?: any) {
        if (preparePayload) {
            const prepard = preparePayload(payload);
            return {
                type,
                ...prepard
            }
        }
        return {
            type,
            payload
        }
    }
    actionCreator.type = type;
    return actionCreator;
}
export default createAction;