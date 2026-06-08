import PropTypes from 'prop-types';
import styles from './TaskItem.module.css';

const TaskItem = ({ task, onToggle, onDelete }) => (
  <div className={`${styles.item} ${task.completed ? styles.completed : ''}`}>
    <input
      type="checkbox"
      checked={task.completed}
      onChange={() => onToggle(task.id, !task.completed)}
    />
    <div className={styles.body}>
      <span className={styles.title}>{task.title}</span>
      {task.description && <p className={styles.description}>{task.description}</p>}
    </div>
    <button onClick={() => onDelete(task.id)} className={styles.deleteBtn}>
      Delete
    </button>
  </div>
);

TaskItem.propTypes = {
  task: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    completed: PropTypes.bool.isRequired,
  }).isRequired,
  onToggle: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default TaskItem;
