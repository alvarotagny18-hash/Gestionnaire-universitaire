import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Sidebar } from '../../shared/sidebar/sidebar';
import { DataService, CoursItem } from '../../services/data';
import { Navbar } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-cours',
  imports: [
    Sidebar,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    Navbar
  ],
  templateUrl: './cours.html',
  styleUrl: './cours.scss',
})
export class Cours {
  searchText = '';
  showForm = false;
  isEditing = false;

  constructor(public dataService: DataService) {}

  get coursList() { return this.dataService.coursList; }

  currentCours: CoursItem = this.emptyCours();

  emptyCours(): CoursItem {
    return { id: 0, intitule: '', professeur: '', filiere: '', credits: 3, semestre: 'Semestre 1', volume: 30 };
  }

  filteredCours() {
    if (!this.searchText) return this.coursList;
    return this.coursList.filter(c =>
      c.intitule.toLowerCase().includes(this.searchText.toLowerCase()) ||
      c.professeur.toLowerCase().includes(this.searchText.toLowerCase()) ||
      c.filiere.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  openForm() {
    this.showForm = true;
    this.isEditing = false;
    this.currentCours = this.emptyCours();
  }

  closeForm() {
    this.showForm = false;
  }

 saveCours() {
  const liste = this.dataService.coursList;
  if(this.isEditing) {
    const index = liste.findIndex(c => c.id === this.currentCours.id);
    liste[index] = { ...this.currentCours};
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
