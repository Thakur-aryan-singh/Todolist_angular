
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Todo } from '../../Todo';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css'
})
export class TodoItem {

  @Input() todo!: Todo;

  @Output() todoDelete: EventEmitter<Todo> = new EventEmitter<Todo>();

  onClick(todo: Todo) {
    this.todoDelete.emit(todo);
    console.log('Delete button triggered');
  }
}
