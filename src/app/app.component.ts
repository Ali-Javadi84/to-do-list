import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AllTaskComponent } from './all-task/all-task.component';
import { HeaderComponent } from './header/header.component';
import { GoalsComponent } from './goals/goals.component';
import { NoteComponent } from './note/note.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,GoalsComponent, AllTaskComponent,HeaderComponent,NoteComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
}
