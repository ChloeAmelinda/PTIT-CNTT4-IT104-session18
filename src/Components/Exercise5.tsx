import React, { useReducer, type ChangeEvent } from 'react'

export default function Exercise5() {
    let initialState={
        text :''
    }
    let reducer = (state:any, action:any)=>{
        switch(action.type){
            case "update":
                return {text: action.payload}
            default:
                return state
        }
    }
    let [state,dispatch] = useReducer(reducer, initialState)
    let handleCahnge =(e:ChangeEvent<HTMLInputElement>)=>{
        dispatch({type:'update', payload: e.target.value})
    }
  return (
    <div>
        <h2>Bai 5</h2>
      <p>{state.text}</p>
      <input type="text" value={state.text} onChange={handleCahnge} />
    </div>
  )
}
