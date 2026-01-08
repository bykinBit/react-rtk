// import { legacy_createStore as createStore } from 'redux';
import { configureStore, createAction, createReducer } from './tookit';
import { useState, useEffect } from 'react';
import createSlice from './tookit/createSlice';

const ADD = 'ADD';
const MINUS = 'MINUS';
const initialState = {
  count: 0
}
// function reducer(state = initialState, action: { type: any; }) {
//   switch (action.type) {
//     case ADD:
//       return { count: state.count + 1 }
//     case MINUS:
//       return { count: state.count - 1 }
//     default:
//       return state
//   }
// }
// const reducer = createReducer(initialState, {
//   [ADD]: (state: any, action: any) => {
//     return { count: state.count + 1 }
//   },
//   [MINUS]: (state: any, action: any) => {
//     return { count: state.count - action.payload }
//   }
// })
const countSlice = createSlice({
  name: 'count',
  initialState,
  reducers: {
    add(state: { count: number; }) {
      return { count: state.count + 1 }
    },
    minus(state: { count: number; }, action: { payload: number; }) {
      return { count: state.count -= action.payload }
    }
  }
})
const { actions, reducer } = countSlice;
const store = configureStore({ reducer, middleware: [], preloadedState: initialState });

function App() {
  const [count, setCount] = useState(store.getState().count);

  useEffect(() => {
    // 订阅 store 变化，当 store 更新时更新组件状态
    const unsubscribe = store.subscribe(() => {
      setCount(store.getState().count);
    });
    // 组件卸载时取消订阅
    return unsubscribe;
  }, []);

  // const add = () => {
  //   return {
  //     type: ADD
  //   }
  // }
  // const minus = () => {
  //   return {
  //     type: MINUS
  //   }
  // }
  // const add = createAction(ADD);
  // const minus = createAction(MINUS, (payload: number) => {
  //   return {
  //     payload: payload * 10
  //   }
  // });
  return (
    <>
      <h1>{count}</h1>
      <button onClick={() => store.dispatch(actions.add())}>+</button>
      <button onClick={() => store.dispatch(actions.minus(1))}>-</button>
    </>
  )
}

export default App
