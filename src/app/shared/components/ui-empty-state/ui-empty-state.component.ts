import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-ui-empty-state',
  templateUrl: './ui-empty-state.component.html',
  standalone: true,
})
export class UiEmptyStateComponent {
  @Input()
  message: string = 'No Data';
}
