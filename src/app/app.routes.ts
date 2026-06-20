import { Routes } from '@angular/router';
import { TodoListComponent } from './features/todos/pages/todo-list.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'todos',
    pathMatch: 'full',
  },
  {
    path: 'todos',
    component: TodoListComponent,
  },
];
