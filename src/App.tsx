// import { legacy_createStore as createStore } from 'redux';
import { configureStore, createAction, createReducer, createSelector } from './tookit';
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
const count1Slice = createSlice({
  name: 'count1',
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
const { actions: count1Actions, reducer: count1Reducer } = count1Slice;


const count2Slice = createSlice({
  name: 'count2',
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
const { actions: count2Actions, reducer: count2Reducer } = count2Slice;
const store = configureStore({ reducer: { count1: count1Reducer, count2: count2Reducer }, middleware: [], preloadedState: { count1: initialState, count2: initialState } });
const selectCount1 = (state: any) => state.count1;
const selectCount2 = (state: any) => state.count2;
const totalSelector = createSelector([selectCount1, selectCount2], (counter1: any, counter2: any) => {
  console.log('计算总和');
  return counter1.count + counter2.count;
});
function Count1() {
  const [count, setCount] = useState(store.getState().count1.count);
  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setCount(store.getState().count1.count);
    });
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
      <button onClick={() => store.dispatch(count1Actions.add())}>+</button>
      <button onClick={() => store.dispatch(count1Actions.minus(1))}>-</button>
    </>
  )
}
function Count2() {
  const [count, setCount] = useState(store.getState().count2.count);
  useEffect(() => {
    // 订阅 store 变化，当 store 更新时更新组件状态
    const unsubscribe = store.subscribe(() => {
      setCount(store.getState().count2.count);
    });
    // 组件卸载时取消订阅
    return unsubscribe;
  }, []);
  return (
    <>
      <h1>{count}</h1>
      <button onClick={() => store.dispatch(count2Actions.add())}>+</button>
      <button onClick={() => store.dispatch(count2Actions.minus(1))}>-</button>
    </>
  );
}
function Sum() {
  const [sum, setSum] = useState(totalSelector(store.getState()));
  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setSum(totalSelector(store.getState()));
    });
    return unsubscribe;
  }, []);
  return (
    <>
      <h1>{sum}</h1>
    </>
  )
}
function App() {

  return (
    <>
      <Count1 />
      <Count2 />
      <Sum />
    </>
  )
}

export default App
