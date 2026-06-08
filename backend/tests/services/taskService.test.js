const { getAllTasks, getTaskById, createTask, updateTask, deleteTask, resetTasks } = require('../../src/services/taskService');
const { tasks } = require('../fixtures/tasks');

beforeEach(() => {
  resetTasks([...tasks]);
});

describe('getAllTasks', () => {
  it('returns all tasks', () => expect(getAllTasks()).toHaveLength(2));

  it('filters by completed', () => {
    expect(getAllTasks({ completed: true }).every(t => t.completed)).toBe(true);
  });
});

describe('getTaskById', () => {
  it('returns the correct task', () => {
    expect(getTaskById(1).title).toBe('Buy groceries');
  });

  it('returns undefined for unknown id', () => {
    expect(getTaskById(999)).toBeUndefined();
  });
});

describe('createTask', () => {
  it('trims whitespace from title', () => {
    expect(createTask({ title: '  Clean  ' }).title).toBe('Clean');
  });

  it('defaults completed to false', () => {
    expect(createTask({ title: 'Test' }).completed).toBe(false);
  });
});

describe('updateTask', () => {
  it('merges updates', () => {
    const task = updateTask(1, { completed: true });
    expect(task.completed).toBe(true);
    expect(task.title).toBe('Buy groceries');
  });

  it('returns null for unknown id', () => {
    expect(updateTask(999, { title: 'ghost' })).toBeNull();
  });
});

describe('deleteTask', () => {
  it('removes the task', () => {
    expect(deleteTask(1)).toBe(true);
    expect(getAllTasks()).toHaveLength(1);
  });

  it('returns false for unknown id', () => {
    expect(deleteTask(999)).toBe(false);
  });
});
