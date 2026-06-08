import { useState } from 'react';
import PropTypes from 'prop-types';
import styles from './AddTaskForm.module.css';

const AddTaskForm = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    setError('');
    await onAdd({ title: title.trim(), description });
    setTitle('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h2 className={styles.heading}>Add Task</h2>
      {error && <p className={styles.error}>{error}</p>}
      <input
        className={styles.input}
        type="text"
        placeholder="Task title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <input
        className={styles.input}
        type="text"
        placeholder="Description (optional)"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
      <button type="submit" className={styles.btn}>Add Task</button>
    </form>
  );
};

AddTaskForm.propTypes = {
  onAdd: PropTypes.func.isRequired,
};

export default AddTaskForm;
