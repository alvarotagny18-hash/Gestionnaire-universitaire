import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Router, RouterLink } from '@angular/router';
import { DataService, Etudiant, FACULTES_DEPARTEMENTS } from '../../services/data';

@Component({
  selector: 'app-inscription',
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, RouterLink],
  templateUrl: './inscription.html',
  styleUrl: './inscription.scss',
})
export class Inscription {
  nom = '';
  matricule = '';
  email = '';
  faculte = '';
  departement = '';
  niveau = '';
  erreur = '';
  succes = false;

  niveaux = ['Licence 1', 'Licence 2', 'Licence 3', 'Master 1', 'Master 2'];

  constructor(private dataService: DataService, private router: Router) {}

  get facultes(): string[] {
    return Object.keys(FACULTES_DEPARTEMENTS);
  }

  get departements(): string[] {
    return this.dataService.getDepartements(this.faculte);
  }

  onFaculteChange() {
    this.departement = '';
  }

  soumettre() {
    this.erreur = '';

    if (!this.nom || !this.matricule || !this.email || !this.faculte || !this.departement || !this.niveau) {
      this.erreur = 'Veuillez remplir tous les champs.';
      return;
    }

    // Vérifier si matricule déjà existant
    const existe = this.dataService.etudiants.find(e => e.matricule === this.matricule);
    if (existe) {
      this.erreur = 'Ce matricule est déjà enregistré.';
      return;
    }

    const nouvelEtudiant: Etudiant = {
      id: Date.now(),
      nom: this.nom,
      matricule: this.matricule,
      email: this.email,
      faculte: this.faculte,
      departement: this.departement,
      niveau: this.niveau,
      actif: false, // En attente de validation
    };

    const liste = this.dataService.etudiants;
    liste.push(nouvelEtudiant);
    this.dataService.etudiants = liste;

    this.succes = true;
  }
}