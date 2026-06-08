// Shared test fixtures — treat as read-only constants.
// Always clone before passing to resetTasks():
//   resetTasks([...tasks])                   ← shallow clone
//   resetTasks(tasks.map(t => ({ ...t })))   ← deep clone if objects gain nested fields
// Never mutate these objects directly — mutations bleed across tests.
const tasks = [
  { title: 'Buy groceries', description: 'Milk, eggs, bread', completed: false },
  { title: 'Write tests', description: 'Cover all routes', completed: true },
];

module.exports = { tasks };
