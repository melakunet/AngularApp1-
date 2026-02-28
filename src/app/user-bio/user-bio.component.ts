import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

// Child component: displays bio with edit functionality
@Component({
  selector: 'app-user-bio',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './user-bio.component.html',
  styleUrl: './user-bio.component.css'
})
export class UserBioComponent {
  @Input() bio!: string; // Receives bio text from parent
  @Output() bioChange = new EventEmitter<string>(); // Sends updated bio to parent

  editing = false; // Tracks edit mode state (display vs. edit)
  editedBio = ''; // Holds temporary edited text before saving

  // Edit mode: switches to textarea and copies current bio
  editBio(): void {
    this.editing = true;
    this.editedBio = this.bio;
  }

  // Save handler: updates bio, notifies parent, and exits edit mode
  saveBio(): void {
    this.bio = this.editedBio;
    this.bioChange.emit(this.bio);
    this.editing = false;
  }
}
