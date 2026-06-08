import { render, screen, fireEvent } from '@testing-library/react';
import AddTaskForm from './AddTaskForm';

it('calls onAdd with trimmed title and description on submit', async () => {
  const onAdd = vi.fn();
  render(<AddTaskForm onAdd={onAdd} />);
  fireEvent.change(screen.getByPlaceholderText('Task title'), { target: { value: '  New task  ' } });
  fireEvent.change(screen.getByPlaceholderText('Description (optional)'), { target: { value: 'Details' } });
  fireEvent.submit(screen.getByRole('button', { name: /add task/i }).closest('form'));
  expect(onAdd).toHaveBeenCalledWith({ title: 'New task', description: 'Details' });
});

it('shows validation error when title is empty', () => {
  render(<AddTaskForm onAdd={() => {}} />);
  fireEvent.submit(screen.getByRole('button', { name: /add task/i }).closest('form'));
  expect(screen.getByText('Title is required')).toBeInTheDocument();
});

it('clears fields after successful submit', async () => {
  const onAdd = vi.fn();
  render(<AddTaskForm onAdd={onAdd} />);
  const input = screen.getByPlaceholderText('Task title');
  fireEvent.change(input, { target: { value: 'My task' } });
  fireEvent.submit(input.closest('form'));
  expect(input.value).toBe('');
});
