import { Injectable } from '@angular/core';

export interface Etudiant {
  id: number;
  nom: string;
  matricule: string;
  email: string;
  faculte: string;
  departement: string;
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

// ─── Données UY1 : Facultés et Départements ───────────────────────────────
export const FACULTES_DEPARTEMENTS: Record<string, string[]> = {
  'Faculté des Sciences (FS)': [
    'Informatique',
    'Mathématiques',
    'Physique',
    'Chimie Organique',
    'Chimie Inorganique',
    'Biochimie',
    'Biologie et Physiologie Animale',
    'Biologie et Physiologie Végétale',
    'Microbiologie',
    'Sciences de la Terre et de l\'Univers',
  ],
  'Faculté des Arts, Lettres et Sciences Humaines (FALSH)': [
    'Anglais',
    'Allemand',
    'Espagnol',
    'Lettres Modernes Françaises',
    'Lettres Bilingues',
    'Histoire',
    'Géographie',
    'Philosophie',
    'Sociologie',
    'Psychologie',
    'Anthropologie',
    'Langues Africaines et Linguistique',
    'Sciences du Langage',
    'Art et Archéologie',
    'Tourisme et Hôtellerie',
    'Littérature et Civilisations Africaines',
  ],
  'Faculté de Médecine et Sciences Biomédicales (FMSB)': [
    'Médecine',
    'Pharmacie',
    'Sciences Biomédicales',
  ],
  'Faculté des Sciences de l\'Éducation (FSE)': [
    'Sciences de l\'Éducation',
    'Ingénierie Éducative',
  ],
};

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

  getFacultes(): string[] {
    return Object.keys(FACULTES_DEPARTEMENTS);
  }

  getDepartements(faculte: string): string[] {
    return FACULTES_DEPARTEMENTS[faculte] || [];
  }
}