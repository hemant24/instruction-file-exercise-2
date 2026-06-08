import { useTasks } from './hooks/useTasks';
import TaskList from './components/TaskList';
import AddTaskForm from './components/AddTaskForm';
import styles from './App.module.css';

const App = () => {
  const { tasks, loading, error, add, update, remove } = useTasks();

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Task Manager</h1>
      <AddTaskForm onAdd={add} />
      <TaskList
        tasks={tasks}
        loading={loading}
        error={error}
        onToggle={(id, completed) => update(id, { completed })}
        onDelete={remove}
      />
    </div>
  );
};

export default App;
