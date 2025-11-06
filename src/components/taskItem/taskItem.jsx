import styles from './Taskitem.module.css';

export const TaskItem = ({task, editTask, deleteTask}) => {

    return (
        <li className={`${styles.container} ${task?.completed ? styles.success : styles.default}`}
            onClick={() => editTask(task.id, !task.completed)}>
            <div className={styles.item}>
                <div className={`${styles.id} ${task?.completed ? styles.idSuccess : styles.idDefault}`}>
                    {task.id}
                </div>
                <div className={ task?.completed ? styles.contentSuccess : styles.contentDefault}>
                    {task.title}
                </div>
            </div>
            <button className='button-primary' onClick={(e) => {
                e.stopPropagation();
                deleteTask(task.id)
                }}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="#2870ff" viewBox="0 0 24 24"  style={{ width: "20px", height: "20px"}}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                </svg>
            </button>
        </li>
    )
}

export default TaskItem;