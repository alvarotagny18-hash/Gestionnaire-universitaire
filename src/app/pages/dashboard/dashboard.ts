import { Component, OnInit } from '@angular/core';
import { Sidebar } from '../../shared/sidebar/sidebar';
import { MatIconModule } from '@angular/material/icon';
import { DataService } from '../../services/data';

@Component({
  selector: 'app-dashboard',
  imports: [
    Sidebar,
    MatIconModule
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  isSidebarCollapsed = false;

  nbEtudiants = 0;
  nbProfesseurs = 0;
  nbCours = 0;
  tauxReussite = 0;
  derniersEtudiants: any[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.nbEtudiants = this.dataService.etudiants.length;
    this.nbProfesseurs = this.dataService.professeurs.length;
    this.nbCours = this.dataService.coursList.length;
    this.calculerTauxReussite();
    this.derniersEtudiants = this.dataService.etudiants.slice(-4).reverse();
  }

  calculerTauxReussite() {
    const notes = this.dataService.notesList;
    if (notes.length === 0) {
      this.tauxReussite = 0;
      return;
    }
    const admis = notes.filter(n => n.note >= 10).length;
    this.tauxReussite = Math.round((admis / notes.length) * 100);
  }
}
