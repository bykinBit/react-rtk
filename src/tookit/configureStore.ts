import { applyMiddleware, combineReducers, compose, legacy_createStore as createStore, isPlainObject } from 'redux';
import type { Reducer, Middleware, Store } from 'redux';
import { thunk } from 'redux-thunk';

// Extend Window interface to include Redux DevTools extension
declare global {
    interface Window {
        __REDUX_DEVTOOLS_EXTENSION_COMPOSE__?: typeof compose;
    }
}

interface ConfigureStoreOptions<S> {
    reducer: Reducer<S, any> | { [key: string]: Reducer<S, any> };
    middleware?: Middleware[];
    preloadedState?: S;
}

function configureStore<S>(options: ConfigureStoreOptions<S>): Store<S, any> {
    const { reducer, middleware = [thunk as unknown as Middleware], preloadedState } = options;
    let rootReducer: Reducer<S, any>;
    if (typeof reducer === 'function') {
        rootReducer = reducer;
    } else if (isPlainObject(reducer)) {
        rootReducer = combineReducers(reducer) as Reducer<S, any>;
    } else {
        throw new Error('Invalid reducer');
    }
    const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
    return createStore(rootReducer, preloadedState, composeEnhancers(applyMiddleware(...middleware))) as Store<S, any>;
}
export default configureStore;