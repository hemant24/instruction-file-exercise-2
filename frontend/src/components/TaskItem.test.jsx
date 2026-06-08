import { render, screen, fireEvent } from '@testing-library/react';
import TaskItem from './TaskItem';

const task = { id: 1, title: 'Test task', description: 'A description', completed: false };

it('renders title and description', () => {
  render(<TaskItem task={task} onToggle={() => {}} onDelete={() => {}} />);
  expect(screen.getByText('Test task')).toBeInTheDocument();
  expect(screen.getByText('A description')).toBeInTheDocument();
});

it('calls onToggle with correct args when checkbox clicked', () => {
  const onToggle = vi.fn();
  render(<TaskItem task={task} onToggle={onToggle} onDelete={() => {}} />);
  fireEvent.click(screen.getByRole('checkbox'));
  expect(onToggle).toHaveBeenCalledWith(1, true);
});

it('calls onDelete with task id when delete clicked', () => {
  const onDelete = vi.fn();
  render(<TaskItem task={task} onToggle={() => {}} onDelete={onDelete} />);
  fireEvent.click(screen.getByRole('button', { name: /delete/i }));
  expect(onDelete).toHaveBeenCalledWith(1);
});

it('applies completed style when task is done', () => {
  const { container } = render(
    <TaskItem task={{ ...task, completed: true }} onToggle={() => {}} onDelete={() => {}} />
  );
  expect(container.firstChild.className).toMatch(/completed/);
});
