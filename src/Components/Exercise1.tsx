import React, { useReducer } from 'react'
const initialState = {
    count : 0
}
export default function Exercise1() {
    const countReducer = (state:any, action:any)=>{
        switch(action.type ){
            case "Increase":
                return{count: state.count +1}
            default:
                return state
        }
    }
    let [state,dispatch] = useReducer(countReducer,initialState)

  return (
    <div>
      <h2>Bai 1:</h2>
     
        <p>{state.count}</p>
        <button onClick={ ()=> dispatch({type:"Increase"})}>Increase</button>
    
    </div>
  )
}
