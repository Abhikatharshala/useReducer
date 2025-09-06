import React, { useReducer } from 'react'

  const initialState= { count: 0 };
function reducer(state,action){
  switch(action.type){
    case "increment" :
      return {count : state.count + 1}
      case "decrement":
        return {count :state.count - 1}
        case "Reset":
        return {count :state.count =  0}
        default :
        return state
  }
}

const App = () => {
  const [state,dispatch]=useReducer(reducer,initialState)
  return (
    <div>
    <h1>count {state.count}</h1>
      <button onClick={()=>dispatch({ type: "increment" })}>increment</button>
      <button onClick={()=>dispatch({type:"decrement"})}>decrement</button>
      <button onClick={()=>dispatch({type:"Reset"})} >reset</button>
    </div>
  )
}

export default App
