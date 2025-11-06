import { useState } from 'react'
import styles from './TaskInput.module.css'

export const TaskInput = ({addTask}) => {

    const [taskTitle, setTaskTitle] = useState("")
    const handleInputChange = (e) => {
        setTaskTitle(e.target.value)
    }

    const handleAddTask = (e) => {
        e.preventDefault();
        if (taskTitle.trim()) {
            addTask(taskTitle);
            setTaskTitle("");
        } else {
            alert("Votre titre est vide")
        }
    }

    return (
        <div className={`box ${styles.element}`}>
            <h2 className={styles.title}>Ajoute ta prochaine tache</h2>
            <form className={styles.container} onSubmit={handleAddTask}>
                <input type='text' className={styles.input}
                    placeholder='Indiquez un titre de tache explicite'
                    onChange={handleInputChange}
                    value={taskTitle}
                    />
                <button className='button-primary' type='submit'>Ajouter</button>
            </form>
        </div>
    )
}

export default TaskInput;