import React, { useReducer } from 'react'


export default function UseReducer() {
    let initialState = {
        count:0
    }
    let countReducer=(state:any , action:any)=>{
        console.log("action" , action);
        if(action.type == "increase"){
            return{count:state.count+action.payload}
        }
        return state
    } 
    let [state,dispatch] = useReducer(countReducer,initialState)
    let increase = ()=>{
        dispatch({type:"Increase" , payload:3})
    }
  return (
    <div>
      <p>{state.count}</p>
      <button onClick={increase}>click</button>
    </div>
  )
}
