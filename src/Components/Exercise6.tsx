import React, { useReducer, type ChangeEvent } from 'react'

export default function Exercise6() {
    const gender = {
        sex:"male"
    }
    const reducer = (state:any , action:any)=>{
        switch(action.type){
            case "select":
                return {sex:action.payload}
            default:
                return state
        }
    }
    const [state , dispatch] = useReducer(reducer , gender)
    const handleChange = (e:ChangeEvent<HTMLInputElement>)=>{
        dispatch({type:"select" ,payload:e.target.value})
    }
  return (
    <div>
      <h2>Bai 6:</h2>
      <form action="">
        <input type="radio"  value={'male'} checked={state.sex === 'male'} onChange={handleChange}/>Male 
        <input type="radio" value={'female'} checked={state.sex ==='female'} onChange={handleChange}/>Female 
        <input type="radio" value={'other'} checked={state.sex === 'other'} onChange={handleChange}/>Other
        <p>{state.sex}</p>
      </form>
    </div>
  )
}
