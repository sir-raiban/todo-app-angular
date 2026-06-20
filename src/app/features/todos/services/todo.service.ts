import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Todo } from '../../../models/todo.model';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private todos = new BehaviorSubject<Todo[]>([]);
  todos$ = this.todos.asObservable();

  addTodo(title: string) {
    const todo: Todo = {
      id: Date.now(),

      title,

      completed: false,
    };

    this.todos.next([...this.todos.value, todo]);
  }

  toggleTodo(id: number) {
    const updated = this.todos.value.map((todo) => {
      if (todo.id === id) {
        return {
          ...todo,
          completed: !todo.completed,
        };
      }

      return todo;
    });

    this.todos.next(updated);
  }

  deleteTodo(id: number) {
    const filtered = this.todos.value.filter((todo) => todo.id !== id);

    this.todos.next(filtered);
  }
}
