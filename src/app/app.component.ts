import { Component } from '@angular/core';
import { User } from './user';
import { UserCardComponent } from './user-card/user-card.component';
import { UserStatusComponent } from './user-status/user-status.component';
import { UserBioComponent } from './user-bio/user-bio.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, UserCardComponent, UserStatusComponent, UserBioComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  // Parent component holds the user state and passes it to child components
  user: User = {
    name: 'John Doe',
    age: 30,
    profilePicture: 'https://via.placeholder.com/150',
    isOnline: true,
    bio: 'Loves coding and Angular.'
  };

  // Event handler: receives new status from UserStatusComponent
  onStatusChange(isOnline: boolean): void {
    this.user.isOnline = isOnline;
  }

  // Event handler: receives new bio text from UserBioComponent
  onBioChange(bio: string): void {
    this.user.bio = bio;
  }
}
