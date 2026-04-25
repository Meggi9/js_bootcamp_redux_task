const INCREMENT_ACTION_TYPE = "INCREMENT";
const DECREMENT_ACTION_TYPE = "DECREMENT";

export function createStore(reducer, initialState) {
    let state = initialState;
    let listeners = [];

    const getState = () => state;

    const dispatch = (action) => {
        state = reducer(state, action);
        listeners.slice().forEach(listener => listener());
    };

    const subscribe = (listener) => {
        listeners.push(listener);
        return () => {
            listeners = listeners.filter(l => l !== listener);
        };
    };

    return { getState, dispatch, subscribe };
}

function counterReducer(state = { count: 0 }, action) {
    switch (action.type) {
        case INCREMENT_ACTION_TYPE: return { count: state.count + 1 };
        case DECREMENT_ACTION_TYPE: return { count: state.count - 1 };
        default: return state;
    }
}

export const store = createStore(counterReducer, { count: 0 });
export const increment = () => store.dispatch({ type: INCREMENT_ACTION_TYPE });
export const decrement = () => store.dispatch({ type: DECREMENT_ACTION_TYPE });
