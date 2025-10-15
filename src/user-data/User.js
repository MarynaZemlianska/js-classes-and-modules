import { Task } from './Task.js';

export class User {
  age = 1;
  tasks = [];

  constructor(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
  }

  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  setAge(newAge) {
    if (typeof newAge === 'number' && Number.isFinite(newAge) && newAge > 0) {
      this.age = newAge;
    }
  }

  addTasks(tasks) {
    const validTasks = tasks.filter((task) => task instanceof Task);
    this.tasks.push(...validTasks);
  }

  getTasksCount() {
    return this.tasks.length;
  }
}


