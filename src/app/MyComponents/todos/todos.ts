
import { Component } from '@angular/core';
import { Todo } from '../../Todo';
import { CommonModule } from '@angular/common';
import { TodoItem } from '../todo-item/todo-item';
import { AddTodo } from '../add-todo/add-todo';

@Component({
  selector: 'app-todos',
  standalone: true,
  imports: [CommonModule, TodoItem, AddTodo],
  styleUrl: './todos.css',
  templateUrl: './todos.html',
})
export class Todos {

  todos: Todo[];

  constructor() {
    this.todos = [
      {
        Sno: 1,
        title: 'this is title',
        desc: 'Description',
        active: true
      },
      {
        Sno: 2,
        title: 'this is title2',
        desc: 'Description',
        active: true
      },
      {
        Sno: 3,
        title: 'this is title3',
        desc: 'Description',
        active: true
      }
    ];
  }

  // Delete Todo
  deleteTodo(todo: Todo) {
    console.log(todo);

    const index = this.todos.indexOf(todo);

    if (index !== -1) {
      this.todos.splice(index, 1);
    }
  }

  // Add Todo
  addTodo(todo: Todo): void {
    console.log("NewTodo:", todo);
    this.todos.push(todo);
  }

}
