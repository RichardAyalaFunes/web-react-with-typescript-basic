import { useReducer } from 'react'

type CounterState = { count: number }
type ActionState = {
    type: "increment" | "decrement" | "reset"
    payload: number
}
const initialState = { count: 0 }

function reducer(state: CounterState, action: ActionState) {
    switch (action.type) {
        case 'increment':
            return { count: state.count + action.payload }
        case 'decrement':
            return { count: state.count - action.payload }
        case 'reset':
            return initialState
        default:
            return state
    }
}


export const Counter = () => {
    const [state, setState] = useReducer(reducer, initialState)

    return (
        <>
            Count: {state.count}
            <br />
            <button onClick={() => setState({ type: 'increment', payload: 10 })}>Increment 10</button>
            <button onClick={() => setState({ type: 'decrement', payload: 5 })}>Decrement 5</button>
            <button onClick={() => setState({ type: 'reset', payload: 0 })}>Reset</button>
        </>
    )
}