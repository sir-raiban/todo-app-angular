import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-ui-button',
  templateUrl: './ui-button.component.html',
  standalone: true,
})
export class UiButtonComponent {
  @Input()
  label: string = '';

  @Input()
  variant: 'primary' | 'success' | 'warning' | 'danger' = 'primary';

  @Output()
  clicked = new EventEmitter<void>();
}
