import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Todo } from '../../../../models/todo.model';

import { UiButtonComponent } from '../../../../shared/components/ui-button/ui-button.component';

@Component({
  selector: 'app-todo-item',
  templateUrl: './todo-item.component.html',
  standalone: true,
  imports: [UiButtonComponent],
})
export class TodoItemComponent {
  @Input()
  todo!: Todo;

  @Output()
  toggle = new EventEmitter<number>();

  @Output()
  remove = new EventEmitter<number>();
}
