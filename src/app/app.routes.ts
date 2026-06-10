import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { Etudiants } from './pages/etudiants/etudiants';
import { Professeurs } from './pages/professeurs/professeurs';
import { Cours } from './pages/cours/cours';
import { Notes } from './pages/notes/notes';
import { EmploiDuTemps } from './pages/emploi-du-temps/emploi-du-temps';
import { authGuard } from './guards/auth-guard';
import { Bulletins } from './pages/bulletins/bulletins';
import { Inscription } from './pages/inscription/inscription';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'inscription', component: Inscription }, // Public, pas de guard
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
  { path: 'etudiants', component: Etudiants, canActivate: [authGuard] },
  { path: 'professeurs', component: Professeurs, canActivate: [authGuard] },
  { path: 'cours', component: Cours, canActivate: [authGuard] },
  { path: 'notes', component: Notes, canActivate: [authGuard] },
  { path: 'emploi-du-temps', component: EmploiDuTemps, canActivate: [authGuard] },
  { path: 'bulletins', component: Bulletins, canActivate: [authGuard] },
  { path: '**', redirectTo: 'login' }
];
