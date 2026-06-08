import PropTypes from 'prop-types';
import TaskItem from './TaskItem';
import styles from './TaskList.module.css';

const TaskList = ({ tasks, loading, error, onToggle, onDelete }) => {
  if (loading) return <p className={styles.message}>Loading tasks...</p>;
  if (error) return <p className={styles.error}>{error}</p>;
  if (!tasks.length) return <p className={styles.message}>No tasks yet.</p>;

  return (
    <div className={styles.list}>
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

TaskList.propTypes = {
  tasks: PropTypes.array.isRequired,
  loading: PropTypes.bool.isRequired,
  error: PropTypes.string,
  onToggle: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default TaskList;
