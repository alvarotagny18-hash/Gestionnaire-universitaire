import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  isFirstTime(): boolean {
    return localStorage.getItem('adminAccount') === null;
  }

  createAccount(email: string, password: string, nom: string): void {
    const account = { email, password, nom, role: 'admin' };
    localStorage.setItem('adminAccount', JSON.stringify(account));
  }

  login(email: string, password: string): boolean {
    const data = localStorage.getItem('adminAccount');
    if (!data) return false;
    const account = JSON.parse(data);
    if (account.email === email && account.password === password) {
      localStorage.setItem('currentUser', JSON.stringify(account));
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem('currentUser');
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('currentUser') !== null;
  }

  getCurrentUser() {
    const data = localStorage.getItem('currentUser');
    return data ? JSON.parse(data) : null;
  }
}
