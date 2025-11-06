import { Header } from "./header/header";
import TaskInput from "./taskInput/taskInput";
import Footer from "./footer/footer";
import TaskList from "./taskList/taskList";
import { useEffect, useState } from "react";


export const TaskContainer = () => {

    const [tasksList, setTasksList] = useState([]);

    useEffect(() => {
        const storedTasks = localStorage.getItem("tasksList")
        if (storedTasks) {
            setTasksList(JSON.parse(storedTasks))
        }
    }, []);

    const saveTasksToLoclaStorage = (tasks) => {
        localStorage.setItem("tasksList", JSON.stringify(tasks))
    }

    const addTask = (title) => {
        const newTask = {
            id: tasksList.length ? tasksList[tasksList.length - 1].id + 1: 1,
            title: title,
            completed: false,
        };
        const updatedTasks = [...tasksList, newTask];
        setTasksList(updatedTasks);
        saveTasksToLoclaStorage(updatedTasks)
    };
    
    const editTask = (id, completedValue) => {
        const updatedTasks = tasksList.map((task) => {
            return task.id === id ? { ...task, completed: completedValue} : task
        });
        setTasksList(updatedTasks);
        saveTasksToLoclaStorage(updatedTasks)
    };
    const deleteTask = (id) => {
        const updatedTasks = tasksList.filter((task) => task.id !== id);
        setTasksList(updatedTasks);
        saveTasksToLoclaStorage(updatedTasks);
    };

    const getTaskCounts = () => {
        const completedTasks = tasksList.filter((task) => task.completed).length;
        const incompletedTasks = tasksList.length - completedTasks;

        return {
            completedTasks,
            incompletedTasks
        }
    }

    const { completedTasks, incompletedTasks } = getTaskCounts();
    
    console.log(completedTasks, incompletedTasks)

    return (
        <main>
            <Header/>
            <TaskInput addTask={addTask}/>
            <TaskList tasksList={tasksList} 
                editTask={editTask} 
                deleteTask={deleteTask} incompletedTasks={incompletedTasks}/>
            <Footer completedTasks={completedTasks}/>
        </main>
    )

}

export default TaskContainer;