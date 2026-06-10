import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [
    FormsModule, MatFormFieldModule, MatInputModule,
    MatIconModule, MatButtonModule, RouterLink
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit {
  email = '';
  password = '';
  nom = '';
  confirmPassword = '';
  erreur = '';
  showPassword = false;
  isFirstTime = false;

  constructor(private router: Router, private authService: AuthService) {}

  ngOnInit() {
    this.isFirstTime = this.authService.isFirstTime();
  }

  onLogin() {
    this.erreur = '';
    if (!this.email || !this.password) {
      this.erreur = 'Veuillez remplir tous les champs.';
      return;
    }
    const success = this.authService.login(this.email, this.password);
    if (success) {
      this.router.navigate(['/dashboard']);
    } else {
      this.erreur = 'Email ou mot de passe incorrect.';
    }
  }

  onCreateAccount() {
    this.erreur = '';
    if (!this.nom || !this.email || !this.password || !this.confirmPassword) {
      this.erreur = 'Veuillez remplir tous les champs.';
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.erreur = 'Les mots de passe ne correspondent pas.';
      return;
    }
    if (this.password.length < 6) {
      this.erreur = 'Le mot de passe doit contenir au moins 6 caractères.';
      return;
    }
    this.authService.createAccount(this.email, this.password, this.nom);
    this.authService.login(this.email, this.password);
    this.router.navigate(['/dashboard']);
  }
}
