import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { Sidebar } from '../../shared/sidebar/sidebar';
import { DataService, Etudiant } from '../../services/data';
import { Navbar } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-etudiants',
  imports: [
    Sidebar,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule,
    Navbar
  ],
  templateUrl: './etudiants.html',
  styleUrl: './etudiants.scss',
})
export class Etudiants {
  searchText = '';
  showForm = false;
  isEditing = false;

  constructor(public dataService: DataService) {}

  get etudiants() { return this.dataService.etudiants; }

  currentEtudiant: Etudiant = this.emptyEtudiant();

  emptyEtudiant(): Etudiant {
    return { id: 0, nom: '', matricule: '', email: '', filiere: '', niveau: 'Licence 1', actif: true };
  }

  // ─── Filières uniques ──────────────────────────────────────────────────────
  getFilieres(): string[] {
    const liste = this.searchText ? this.filteredEtudiants() : this.etudiants;
    const filieres = liste.map(e => e.filiere).filter(f => f);
    return [...new Set(filieres)].sort();
  }

  // ─── Niveaux uniques pour une filière ─────────────────────────────────────
  getNiveaux(filiere: string): string[] {
    const liste = this.searchText ? this.filteredEtudiants() : this.etudiants;
    const ordre = ['Licence 1', 'Licence 2', 'Licence 3', 'Master 1', 'Master 2'];
    const niveaux = liste
      .filter(e => e.filiere === filiere)
      .map(e => e.niveau);
    const unique = [...new Set(niveaux)];
    return unique.sort((a, b) => ordre.indexOf(a) - ordre.indexOf(b));
  }

  // ─── Étudiants par filière et niveau ──────────────────────────────────────
  getEtudiantsParFiliereNiveau(filiere: string, niveau: string): Etudiant[] {
    const liste = this.searchText ? this.filteredEtudiants() : this.etudiants;
    return liste.filter(e => e.filiere === filiere && e.niveau === niveau);
  }

  // ─── Stats par filière ─────────────────────────────────────────────────────
  getNbEtudiantsFiliere(filiere: string): number {
    return this.etudiants.filter(e => e.filiere === filiere).length;
  }

  getNbActifsFiliere(filiere: string): number {
    return this.etudiants.filter(e => e.filiere === filiere && e.actif).length;
  }

  // ─── Recherche ─────────────────────────────────────────────────────────────
  filteredEtudiants(): Etudiant[] {
    if (!this.searchText) return this.etudiants;
    return this.etudiants.filter(e =>
      e.nom.toLowerCase().includes(this.searchText.toLowerCase()) ||
      e.filiere.toLowerCase().includes(this.searchText.toLowerCase()) ||
      e.matricule.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  // ─── CRUD ──────────────────────────────────────────────────────────────────
  openForm() {
    this.showForm = true;
    this.isEditing = false;
    this.currentEtudiant = this.emptyEtudiant();
  }

  closeForm() {
    this.showForm = false;
  }

  saveEtudiant() {
    const liste = this.dataService.etudiants;
    if (this.isEditing) {
      const index = liste.findIndex(e => e.id === this.currentEtudiant.id);
      liste[index] = { ...this.currentEtudiant };
    } else {
      this.currentEtudiant.id = Date.now();
      liste.push({ ...this.currentEtudiant });
    }
    this.dataService.etudiants = liste;
    this.closeForm();
  }

  editEtudiant(etudiant: Etudiant) {
    this.currentEtudiant = { ...etudiant };
    this.isEditing = true;
    this.showForm = true;
  }

  deleteEtudiant(id: number) {
    this.dataService.etudiants = this.dataService.etudiants.filter(e => e.id !== id);
  }
}