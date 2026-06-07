import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Sidebar } from '../../shared/sidebar/sidebar';
import { Navbar } from '../../shared/navbar/navbar';

interface Professeur {
  id: number;
  nom: string;
  email: string;
  specialite: string;
  grade: string;
  typesSeance: string[]; // CM, TD, TP
}

@Component({
  selector: 'app-professeurs',
  imports: [
    Sidebar,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    Navbar
  ],
  templateUrl: './professeurs.html',
  styleUrl: './professeurs.scss',
})
export class Professeurs {
  searchText = '';
  showForm = false;
  isEditing = false;

  typesSeanceOptions = ['CM', 'TD', 'TP'];

  professeurs: Professeur[] = [
    { id: 1, nom: 'Dr. Mbarga Paul', email: 'mbarga@uy1.cm', specialite: 'Algorithmique', grade: 'Maître de conférences', typesSeance: [] },
    { id: 2, nom: 'Pr. Atangana Claire', email: 'atangana@uy1.cm', specialite: 'Mathématiques', grade: 'Professeur', typesSeance: [] },
    { id: 3, nom: 'Dr. Biya Marc', email: 'biya@uy1.cm', specialite: 'Réseaux', grade: 'Assistant', typesSeance: [] },
    { id: 4, nom: 'Dr. Nkoa Julie', email: 'nkoa@uy1.cm', specialite: 'Base de données', grade: 'Chargé de cours', typesSeance: [] },
  ];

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
    this.closeForm();
  }

  editProfesseur(professeur: Professeur) {
    this.currentProfesseur = { ...professeur, typesSeance: [...professeur.typesSeance] };
    this.isEditing = true;
    this.showForm = true;
  }

  deleteProfesseur(id: number) {
    this.professeurs = this.professeurs.filter(p => p.id !== id);
  }

  getBadgeClass(type: string): string {
    if (type === 'CM') return 'badge-cm';
    if (type === 'TD') return 'badge-td';
    if (type === 'TP') return 'badge-tp';
    return '';
  }
}
