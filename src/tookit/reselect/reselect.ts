function createSelector(selectors: any, combiner: any) {
    let lastState: any, lastValue: any;
    return function (state: any) {
        if (lastState === state) {
            return lastValue;
        }
        const values = selectors.map((selector: any) => selector(state));
        lastValue = combiner(...values);
        lastState = state;
        return lastValue;
    }
}
export default createSelector;