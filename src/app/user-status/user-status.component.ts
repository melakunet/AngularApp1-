import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

// Child component: displays online/offline status with toggle button
@Component({
  selector: 'app-user-status',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-status.component.html',
  styleUrl: './user-status.component.css'
})
export class UserStatusComponent {
  @Input() isOnline!: boolean; // Receives status from parent
  @Output() statusChange = new EventEmitter<boolean>(); // Sends updated status to parent

  // Toggle handler: flips status and notifies parent via event
  toggleStatus(): void {
    this.isOnline = !this.isOnline;
    this.statusChange.emit(this.isOnline);
  }
}
