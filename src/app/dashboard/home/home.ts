import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  logout() {
    localStorage.removeItem('token');
    location.href = '/'; // simple redirect
  }
}
