import React, { useReducer } from 'react'

type Job = { id: number; title: string; completed: boolean }
type State = { jobs: Job[]; new_title: string }
type Action =
  | { type: 'UPDATE_TITLE'; payload: string }
  | { type: 'ADD'; payload: Job }
  | { type: 'DELETE'; payload: number }

const initial: State = {
  jobs: [
    { id: 1, title: 'học C++', completed: true },
    { id: 2, title: 'python', completed: false },
  ],
  new_title: '',
}

function todoReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'UPDATE_TITLE':
      return { ...state, new_title: action.payload }
    case 'ADD':
      return { ...state, jobs: [...state.jobs, action.payload], new_title: '' }
    case 'DELETE':
      return { ...state, jobs: state.jobs.filter(j => j.id !== action.payload) }
    default:
      return state
  }
}

export default function Todos() {
  const [state, dispatch] = useReducer(todoReducer, initial)

  const addTodo = (e?: React.FormEvent) => {
    e?.preventDefault()
    const title = state.new_title.trim()
    if (!title) return
    dispatch({
      type: 'ADD',
      payload: { id: Math.floor(Math.random() * 1e7), title, completed: false },
    })
  }

  return (
    <div style={{ maxWidth: 520 }}>
      <h2>Bài 8</h2>

      <form onSubmit={addTodo} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input
          type="text"
          value={state.new_title}
          onChange={(e) => dispatch({ type: 'UPDATE_TITLE', payload: e.target.value })}
          placeholder="Nhập công việc..."
          style={{ flex: 1 }}
        />
        <button type="submit">Thêm công việc</button>
      </form>

      <h3>DANH SÁCH CÔNG VIỆC</h3>
      <ul style={{ paddingLeft: 18 }}>
        {state.jobs.map(job => (
          <li key={job.id} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <span style={{ flex: 1 }}>{job.title}</span>
            <button type="button" onClick={() => dispatch({ type: 'DELETE', payload: job.id })}>
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
