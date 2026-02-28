import { Component, Input } from '@angular/core';
import { User } from '../user';
import { CommonModule } from '@angular/common';

// Child component: displays user profile information (name, age, picture)
@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.css'
})
export class UserCardComponent {
  @Input() user!: User; // Receives user data from parent via property binding
}
