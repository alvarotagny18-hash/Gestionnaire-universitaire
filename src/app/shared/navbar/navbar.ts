import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar implements OnInit {
  nomAdmin = 'Admin';
  initialeAdmin = 'A';

  constructor(private authService: AuthService) {}

  ngOnInit() {
    const user = this.authService.getCurrentUser();
    this.nomAdmin = user ? user.nom : 'Admin';
    this.initialeAdmin = this.nomAdmin.charAt(0).toUpperCase();
  }
}
