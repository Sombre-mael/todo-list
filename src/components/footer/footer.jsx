import styles from './Footer.module.css';

export const Footer = ({completedTasks}) => {

    if(completedTasks) {
        return (
            <footer>
                <code className={styles.footer}>
                    Avec TaskFlow tu as eliminer {completedTasks} tache
                    {completedTasks > 1 ? "s" : null} !
                </code>
            </footer>
        )
    }
}

export default Footer;