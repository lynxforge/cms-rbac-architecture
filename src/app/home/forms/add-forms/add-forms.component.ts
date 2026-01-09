import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '../forms.module';

@Component({
  selector: 'app-add-forms',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-forms.component.html',
  styleUrl: './add-forms.component.scss'
})
export class AddFormsComponent {

}
