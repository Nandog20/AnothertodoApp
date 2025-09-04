import { useEffect } from "react"
import TaskView from "./components/Taskview"
import useTask from "./hooks/useTask"



function App() {

  const { list, task, addTask, handleChange, onEdit, onDelete, changeState, resetApp } = useTask()

  useEffect(()=>{
      localStorage.setItem('ActivityList', JSON.stringify(list))
  },[list])

  

  return (
    <>
        <header className="flex justify-between  mx-4 items-center">
          <h1 className="font-black text-gray-800 text-6xl text-center py-4">Todo list</h1>
          <button className="bg-red-500 text-white px-4 py-2 rounded-xl font-medium" onClick={resetApp}>Resetear</button>
        </header>

        <div className="flex justify-center py-4 max-w-4xl mx-auto">
          <input value={task.value} type="text"  className="border border-gray-600 rounded-lg p-2 w-2xl mx-2" placeholder="Agregar tarea 1" onChange={value => handleChange(value.target.value)}/>
          <button className="p-2 rounded-lg text-center bg-cyan-700 text-white font-medium " onClick={()=>addTask()}>Agregar tarea</button>
        </div>

        <div className="flex flex-col space-y-5 items-center">
          <ul className="p-2 mt-5 space-y-5 w-3xl ">
            {list.length>0 ? list.map(item =>(
              <TaskView 
                key={item.id} 
                item = {item}
                onEdit={onEdit}
                onDelete={onDelete}
                changeState ={changeState}
              />
            )) : <h2 className="text-center font-bold text-gray-600 text-2xl opacity-50">No hay tareas por el momento</h2>}
          </ul>
        </div>

    </>
  )
}

export default App
