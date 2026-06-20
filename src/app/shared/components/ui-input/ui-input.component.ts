import { Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-ui-input',
  templateUrl: './ui-input.component.html',
  standalone: true,
  imports: [ReactiveFormsModule],
})
export class UiInputComponent {
  @Input({ required: true })
  control!: FormControl;

  @Input()
  placeholder: string = '';
}
