import { Injectable } from '@angular/core';

export interface Etudiant {
  id: number;
  nom: string;
  matricule: string;
  email: string;
  filiere: string;
  niveau: string;
  actif: boolean;
}

export interface NoteItem {
  id: number;
  etudiant: string;
  matiere: string;
  note: number;
  semestre: string;
}

export interface Professeur {
  id: number;
  nom: string;
  email: string;
  specialite: string;
  grade: string;
}

export interface CoursItem {
  id: number;
  intitule: string;
  professeur: string;
  filiere: string;
  credits: number;
  semestre: string;
  volume: number;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {

  get etudiants(): Etudiant[] {
    const data = localStorage.getItem('etudiants');
    return data ? JSON.parse(data) : [];
  }

  set etudiants(value: Etudiant[]) {
    localStorage.setItem('etudiants', JSON.stringify(value));
  }

  get professeurs(): Professeur[] {
    const data = localStorage.getItem('professeurs');
    return data ? JSON.parse(data) : [];
  }

  set professeurs(value: Professeur[]) {
    localStorage.setItem('professeurs', JSON.stringify(value));
  }

  get coursList(): CoursItem[] {
    const data = localStorage.getItem('cours');
    return data ? JSON.parse(data) : [];
  }

  set coursList(value: CoursItem[]) {
    localStorage.setItem('cours', JSON.stringify(value));
  }

  get notesList(): NoteItem[] {
    const data = localStorage.getItem('notes');
    return data ? JSON.parse(data) : [];
  }

  set notesList(value: NoteItem[]) {
    localStorage.setItem('notes', JSON.stringify(value));
  }

  getNomEtudiants() { return this.etudiants.map(e => e.nom); }
  getNomCours() { return this.coursList.map(c => c.intitule); }
}