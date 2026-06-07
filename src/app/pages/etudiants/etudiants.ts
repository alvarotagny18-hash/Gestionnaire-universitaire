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
    return { id: 0, nom: '', matricule: '', email: '', faculte: '', departement: '', niveau: '', actif: true };
  }

  // ─── Départements filtrés selon la faculté choisie ─────────────────────
  get departementsDisponibles(): string[] {
    return this.dataService.getDepartements(this.currentEtudiant.faculte);
  }

  onFaculteChange() {
    this.currentEtudiant.departement = '';
  }

  // ─── Facultés uniques dans la liste ───────────────────────────────────
  getFacultes(): string[] {
    const liste = this.searchText ? this.filteredEtudiants() : this.etudiants;
    const facultes = liste.map(e => e.faculte).filter(f => f);
    return [...new Set(facultes)].sort();
  }

  // ─── Départements uniques pour une faculté ─────────────────────────────
  getDepartements(faculte: string): string[] {
    const liste = this.searchText ? this.filteredEtudiants() : this.etudiants;
    const deps = liste.filter(e => e.faculte === faculte).map(e => e.departement);
    return [...new Set(deps)].sort();
  }

  // ─── Niveaux uniques pour une faculté + département ────────────────────
  getNiveaux(faculte: string, departement: string): string[] {
    const ordre = ['Licence 1', 'Licence 2', 'Licence 3', 'Master 1', 'Master 2'];
    const liste = this.searchText ? this.filteredEtudiants() : this.etudiants;
    const niveaux = liste
      .filter(e => e.faculte === faculte && e.departement === departement)
      .map(e => e.niveau);
    return [...new Set(niveaux)].sort((a, b) => ordre.indexOf(a) - ordre.indexOf(b));
  }

  // ─── Étudiants par faculté, département et niveau ──────────────────────
  getEtudiantsGroupe(faculte: string, departement: string, niveau: string): Etudiant[] {
    const liste = this.searchText ? this.filteredEtudiants() : this.etudiants;
    return liste.filter(e =>
      e.faculte === faculte &&
      e.departement === departement &&
      e.niveau === niveau
    );
  }

  // ─── Stats ─────────────────────────────────────────────────────────────
  getNbEtudiantsFaculte(faculte: string): number {
    return this.etudiants.filter(e => e.faculte === faculte).length;
  }

  getNbActifsFaculte(faculte: string): number {
    return this.etudiants.filter(e => e.faculte === faculte && e.actif).length;
  }

  getNbEtudiantsDep(faculte: string, dep: string): number {
    return this.etudiants.filter(e => e.faculte === faculte && e.departement === dep).length;
  }

  // ─── Recherche ─────────────────────────────────────────────────────────
  filteredEtudiants(): Etudiant[] {
    if (!this.searchText) return this.etudiants;
    return this.etudiants.filter(e =>
      e.nom.toLowerCase().includes(this.searchText.toLowerCase()) ||
      e.faculte.toLowerCase().includes(this.searchText.toLowerCase()) ||
      e.departement.toLowerCase().includes(this.searchText.toLowerCase()) ||
      e.matricule.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  // ─── CRUD ──────────────────────────────────────────────────────────────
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