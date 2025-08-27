import React, { useReducer } from 'react'

type Job = {
  id: number;
  title: string;
  completed: boolean; // sửa tên field
}

export default function Todos() {
  const initial = {
    jobs: [
      {
        id: 1,
        title: "học C++",
        completed: true
      },
      {
        id: 2,
        title: "python",
        completed: false
      }
    ],
    new_title: ""
  }

  const todoReducer = (state: any, action: any) => {
    switch (action.type) {
      case "ADD":
        console.log("thêm công việc");
        return {
          ...state,                                   // giữ các field khác
          jobs: [...state.jobs, action.payload],      // thêm job
          new_title: ""                               // clear input
        }
      case "UPDATE_TITLE":
        return {
          ...state,
          new_title: action.payload
        }
      default:
        return state
    }
  }

  const [todos, dispatch] = useReducer(todoReducer, initial);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
    // không mutate initial, dùng dispatch để cập nhật state
    dispatch({ type: "UPDATE_TITLE", payload: e.target.value })
  }

  const addTodo = () => {
    const title = (todos.new_title || "").trim()
    if (!title) return; // tránh thêm rỗng
    // bắn dispatch kèm thông tin công việc lên reducer
    const newTodo = {
      id: Math.floor(Math.random() * 9999999),
      title,
      completed: false
    }
    dispatch({ type: "ADD", payload: newTodo });
  }

  return (
    <div>
        <h2>Bai 7</h2>
      <input onChange={handleChange} value={todos.new_title} type="text" />
      <button onClick={addTodo}>Thêm công việc</button>
      {todos.jobs.map((item: Job) => {
        return <li key={item.id}>{item.title} <button>Xóa</button></li>
      })}
    </div>
  )
}
