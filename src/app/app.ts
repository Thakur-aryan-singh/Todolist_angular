import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Todos } from './MyComponents/todos/todos';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [RouterOutlet, Todos, FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('cwh-todo-list');
}
