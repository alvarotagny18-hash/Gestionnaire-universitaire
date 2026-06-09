import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Sidebar } from '../../shared/sidebar/sidebar';
import { DataService, CoursItem, NIVEAUX } from '../../services/data';
import { Navbar } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-cours',
  imports: [Sidebar, FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, Navbar],
  templateUrl: './cours.html',
  styleUrl: './cours.scss',
})
export class Cours {
  searchText = '';
  showForm = false;
  isEditing = false;
  niveaux = NIVEAUX;

  constructor(public dataService: DataService) {}

  get coursList() { return this.dataService.coursList; }

  currentCours: CoursItem = this.emptyCours();

  emptyCours(): CoursItem {
    return { id: 0, intitule: '', professeur: '', faculte: '', departement: '', niveau: '', credits: 3, semestre: '', volume: 30 };
  }

  // ─── Départements filtrés ──────────────────────────────────────────────
  get departementsDisponibles(): string[] {
    return this.dataService.getDepartements(this.currentCours.faculte);
  }

  onFaculteChange() {
    this.currentCours.departement = '';
    this.currentCours.niveau = '';
  }

  onDepartementChange() {
    this.currentCours.niveau = '';
  }

  // ─── Groupement affichage ──────────────────────────────────────────────
  getFacultes(): string[] {
    const liste = this.searchText ? this.filteredCours() : this.coursList;
    return [...new Set(liste.map(c => c.faculte).filter(f => f))].sort();
  }

  getDepartementsAffichage(faculte: string): string[] {
    const liste = this.searchText ? this.filteredCours() : this.coursList;
    return [...new Set(liste.filter(c => c.faculte === faculte).map(c => c.departement))].sort();
  }

  getNiveauxAffichage(faculte: string, dep: string): string[] {
    const liste = this.searchText ? this.filteredCours() : this.coursList;
    const niveaux = liste.filter(c => c.faculte === faculte && c.departement === dep).map(c => c.niveau);
    return [...new Set(niveaux)].sort((a, b) => NIVEAUX.indexOf(a) - NIVEAUX.indexOf(b));
  }

  getCoursGroupe(faculte: string, dep: string, niveau: string, semestre: string): CoursItem[] {
    const liste = this.searchText ? this.filteredCours() : this.coursList;
    return liste.filter(c =>
      c.faculte === faculte && c.departement === dep &&
      c.niveau === niveau && c.semestre === semestre
    );
  }

  getNbCoursDep(faculte: string, dep: string): number {
    return this.coursList.filter(c => c.faculte === faculte && c.departement === dep).length;
  }

  getTotalCreditsDep(faculte: string, dep: string): number {
    return this.coursList
      .filter(c => c.faculte === faculte && c.departement === dep)
      .reduce((sum, c) => sum + c.credits, 0);
  }

  // ─── Recherche ─────────────────────────────────────────────────────────
  filteredCours(): CoursItem[] {
    if (!this.searchText) return this.coursList;
    return this.coursList.filter(c =>
      c.intitule.toLowerCase().includes(this.searchText.toLowerCase()) ||
      c.professeur.toLowerCase().includes(this.searchText.toLowerCase()) ||
      c.departement.toLowerCase().includes(this.searchText.toLowerCase()) ||
      c.faculte.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  // ─── CRUD ──────────────────────────────────────────────────────────────
  openForm() {
    this.showForm = true;
    this.isEditing = false;
    this.currentCours = this.emptyCours();
  }

  closeForm() { this.showForm = false; }

  saveCours() {
    const liste = this.dataService.coursList;
    if (this.isEditing) {
      const index = liste.findIndex(c => c.id === this.currentCours.id);
      liste[index] = { ...this.currentCours };
    } else {
      this.currentCours.id = Date.now();
      liste.push({ ...this.currentCours });
    }
    this.dataService.coursList = liste;
    this.closeForm();
  }

  editCours(cours: CoursItem) {
    this.currentCours = { ...cours };
    this.isEditing = true;
    this.showForm = true;
  }

  deleteCours(id: number) {
    this.dataService.coursList = this.dataService.coursList.filter(c => c.id !== id);
  }
}
