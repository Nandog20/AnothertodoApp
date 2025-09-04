import { useState } from "react";

function useTask() {
  const initialList = () => {
    const list = localStorage.getItem("ActivityList");
    return list ? JSON.parse(list) : [];
  };

  const [list, setList] = useState(initialList);

  const [task, setTask] = useState({ value: "", id: null, finished: false });

  const handleChange = (value) => {
    setTask((prev) => ({ ...prev, value }));
  };

  function addTask() {
    //validar que no sea vacío
    if (task.value.trim() === "") return;

    if (task.id !== null) {
      const updatedList = list.map((item) =>
        item.id === task.id ? { ...item, value: task.value } : item
      );
      setList(updatedList);
      setTask({ value: "", id: null });
    } else {
      const newTask = {
        value: task.value,
        id: list.length,
        finished: false,
      };
      setList([...list, newTask]);
      setTask({ value: "", id: null, finished: false });
    }
  }

  function onEdit(id) {
    const edit = list.find((item) => item.id === id);
    console.log(edit);
    setTask({ value: edit.value, id: edit.id });
  }

  function onDelete(id) {
    const updatedList = list.filter((task) => task.id !== id);
    setList(updatedList);
  }

  function changeState(id, event) {
    const updatedList = list.map((item) =>
      item.id === id ? { ...item, finished: event.target.checked } : item
    );
    setList(updatedList);
  }

  function resetApp(){
    setList([])
  }

  return{
    list,
    task,
    addTask,
    handleChange,
    onEdit,
    onDelete,
    changeState,
    resetApp
  }

}

export default useTask;
