import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TodoService } from '../services/todo.service';
import { Todo } from '../../../models/todo.model';

import { UiInputComponent } from '../../../shared/components/ui-input/ui-input.component';
import { UiButtonComponent } from '../../../shared/components/ui-button/ui-button.component';
import { UiEmptyStateComponent } from '../../../shared/components/ui-empty-state/ui-empty-state.component';
import { TodoItemComponent } from '../components/todo-item/todo-item.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    UiInputComponent,
    UiButtonComponent,
    UiEmptyStateComponent,
    TodoItemComponent,
  ],
})
export class TodoListComponent implements OnInit {
  todos: Todo[] = [];

  titleControl = new FormControl('');

  constructor(private todoService: TodoService) {}

  ngOnInit(): void {
    this.todoService.todos$.subscribe((todos) => {
      this.todos = todos;
    });
  }

  addTodo() {
    const title = this.titleControl.value;

    if (!title?.trim()) {
      return;
    }

    this.todoService.addTodo(title);

    this.titleControl.reset();
  }

  toggle(id: number) {
    this.todoService.toggleTodo(id);
  }

  remove(id: number) {
    this.todoService.deleteTodo(id);
  }
}
