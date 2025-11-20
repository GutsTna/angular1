import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  sms: string  = 'Felicitations!!!';
}
