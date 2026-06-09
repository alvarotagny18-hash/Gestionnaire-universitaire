import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { NgClass } from '@angular/common';
import { Sidebar } from '../../shared/sidebar/sidebar';
import { DataService, Professeur } from '../../services/data';
import { Navbar } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-professeurs',
  imports: [
    Sidebar,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    NgClass,
    Navbar
  ],
  templateUrl: './professeurs.html',
  styleUrl: './professeurs.scss',
})
export class Professeurs implements OnInit {
  searchText = '';
  showForm = false;
  isEditing = false;

  typesSeanceOptions = ['CM', 'TD', 'TP'];
  professeurs: Professeur[] = [];

  constructor(public dataService: DataService) {}

  ngOnInit() {
    this.professeurs = this.dataService.professeurs;
  }

  currentProfesseur: Professeur = this.emptyProfesseur();

  emptyProfesseur(): Professeur {
    return { id: 0, nom: '', email: '', specialite: '', grade: '', typesSeance: [] };
  }

  filteredProfesseurs() {
    if (!this.searchText) return this.professeurs;
    return this.professeurs.filter(p =>
      p.nom.toLowerCase().includes(this.searchText.toLowerCase()) ||
      p.specialite.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  openForm() {
    this.showForm = true;
    this.isEditing = false;
    this.currentProfesseur = this.emptyProfesseur();
  }

  closeForm() {
    this.showForm = false;
  }

  saveProfesseur() {
    if (this.isEditing) {
      const index = this.professeurs.findIndex(p => p.id === this.currentProfesseur.id);
      this.professeurs[index] = { ...this.currentProfesseur };
    } else {
      this.currentProfesseur.id = Date.now();
      this.professeurs.push({ ...this.currentProfesseur });
    }
    this.dataService.professeurs = this.professeurs;
    this.closeForm();
  }

  editProfesseur(professeur: Professeur) {
    this.currentProfesseur = { ...professeur, typesSeance: [...(professeur.typesSeance || [])] };
    this.isEditing = true;
    this.showForm = true;
  }

  deleteProfesseur(id: number) {
    this.professeurs = this.professeurs.filter(p => p.id !== id);
    this.dataService.professeurs = this.professeurs;
  }

  getBadgeClass(type: string): string {
    if (type === 'CM') return 'badge-cm';
    if (type === 'TD') return 'badge-td';
    if (type === 'TP') return 'badge-tp';
    return '';
  }
}
