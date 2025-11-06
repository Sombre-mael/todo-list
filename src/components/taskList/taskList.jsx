import TaskItem from '../taskItem/taskItem';
import styles from './TaskList.module.css';

export const TaskList = ({tasksList, editTask, deleteTask, incompletedTasks}) => {

    const taskList = tasksList.map((task) => (
        <TaskItem key={task.id} task={task} editTask={editTask} deleteTask={deleteTask}/>
    ));


    if(taskList && taskList.length > 0) {

        return (
            <div className='box'>
                {incompletedTasks > 0 && (
                    <h2 className={styles.title}>
                    Il te reste encore <span className='important'>{incompletedTasks}</span> taches a accompir !
                    </h2>
                )}

                {incompletedTasks === 0 && (
                    <h2 className={styles.title}>
                    Genial tu as completer toutes tes taches. Bravo !
                    </h2>
                )}

                {tasksList && tasksList.length > 0 && (
                    <ul className={styles.container}>
                        {taskList}
                    </ul>
                    )
                }
        </div>
        );
    } 
    return (
        <div className='box'>
            <h2 className={styles.emptyState}>
                Salut, Tu n'as rien a faire ! Profite de ton temps libre
            </h2>
        </div>
    );
};

export default TaskList;