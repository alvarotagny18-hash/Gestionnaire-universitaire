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
    Sidebar, FormsModule, MatFormFieldModule,
    MatInputModule, MatSelectModule, MatIconModule, Navbar
  ],
  templateUrl: './etudiants.html',
  styleUrl: './etudiants.scss',
})
export class Etudiants {
  searchText = '';
  showForm = false;
  isEditing = false;
  showImport = false;
  importErreur = '';
  importSucces = '';
  importPreview: Etudiant[] = [];

  constructor(public dataService: DataService) {}

  get etudiants() { return this.dataService.etudiants; }

  currentEtudiant: Etudiant = this.emptyEtudiant();

  emptyEtudiant(): Etudiant {
    return { id: 0, nom: '', matricule: '', email: '', faculte: '', departement: '', niveau: '', actif: true };
  }

  get departementsDisponibles(): string[] {
    return this.dataService.getDepartements(this.currentEtudiant.faculte);
  }

  onFaculteChange() {
    this.currentEtudiant.departement = '';
  }

  getFacultes(): string[] {
    const liste = this.searchText ? this.filteredEtudiants() : this.etudiants;
    return [...new Set(liste.map(e => e.faculte).filter(f => f))].sort();
  }

  getDepartements(faculte: string): string[] {
    const liste = this.searchText ? this.filteredEtudiants() : this.etudiants;
    return [...new Set(liste.filter(e => e.faculte === faculte).map(e => e.departement))].sort();
  }

  getNiveaux(faculte: string, departement: string): string[] {
    const ordre = ['Licence 1', 'Licence 2', 'Licence 3', 'Master 1', 'Master 2'];
    const liste = this.searchText ? this.filteredEtudiants() : this.etudiants;
    const niveaux = liste.filter(e => e.faculte === faculte && e.departement === departement).map(e => e.niveau);
    return [...new Set(niveaux)].sort((a, b) => ordre.indexOf(a) - ordre.indexOf(b));
  }

  getEtudiantsGroupe(faculte: string, departement: string, niveau: string): Etudiant[] {
    const liste = this.searchText ? this.filteredEtudiants() : this.etudiants;
    return liste.filter(e => e.faculte === faculte && e.departement === departement && e.niveau === niveau);
  }

  getNbEtudiantsFaculte(faculte: string): number {
    return this.etudiants.filter(e => e.faculte === faculte).length;
  }

  getNbActifsFaculte(faculte: string): number {
    return this.etudiants.filter(e => e.faculte === faculte && e.actif).length;
  }

  getNbEtudiantsDep(faculte: string, dep: string): number {
    return this.etudiants.filter(e => e.faculte === faculte && e.departement === dep).length;
  }

  filteredEtudiants(): Etudiant[] {
    if (!this.searchText) return this.etudiants;
    return this.etudiants.filter(e =>
      e.nom.toLowerCase().includes(this.searchText.toLowerCase()) ||
      e.faculte.toLowerCase().includes(this.searchText.toLowerCase()) ||
      e.departement.toLowerCase().includes(this.searchText.toLowerCase()) ||
      e.matricule.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  openForm() {
    this.showForm = true;
    this.isEditing = false;
    this.showImport = false;
    this.currentEtudiant = this.emptyEtudiant();
  }

  closeForm() { this.showForm = false; }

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
    this.showImport = false;
  }

  deleteEtudiant(id: number) {
    this.dataService.etudiants = this.dataService.etudiants.filter(e => e.id !== id);
  }

  // ─── Import CSV ────────────────────────────────────────────────────────
  openImport() {
    this.showImport = true;
    this.showForm = false;
    this.importErreur = '';
    this.importSucces = '';
    this.importPreview = [];
  }

  closeImport() {
    this.showImport = false;
    this.importErreur = '';
    this.importSucces = '';
    this.importPreview = [];
  }

  onFileSelected(event: Event) {
    this.importErreur = '';
    this.importSucces = '';
    this.importPreview = [];

    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;

    const file = input.files[0];
    const ext = file.name.split('.').pop()?.toLowerCase();

    if (ext !== 'csv') {
      this.importErreur = 'Format non supporté. Utilisez un fichier CSV.';
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      this.parseCSV(text);
    };
    reader.readAsText(file, 'UTF-8');
  }

  parseCSV(text: string) {
    const lines = text.split('\n').map(l => l.trim()).filter(l => l);
    if (lines.length < 2) {
      this.importErreur = 'Le fichier est vide ou ne contient pas de données.';
      return;
    }

    // Détection séparateur (virgule ou point-virgule)
    const sep = lines[0].includes(';') ? ';' : ',';
    const headers = lines[0].split(sep).map(h => h.trim().toLowerCase());

    // Colonnes attendues
    const required = ['nom', 'matricule', 'email', 'faculte', 'departement', 'niveau'];
    const missing = required.filter(r => !headers.includes(r));
    if (missing.length > 0) {
      this.importErreur = `Colonnes manquantes : ${missing.join(', ')}. Vérifiez le modèle.`;
      return;
    }

    const idx = (col: string) => headers.indexOf(col);
    const etudiants: Etudiant[] = [];
    const erreurs: string[] = [];

    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(sep).map(c => c.trim().replace(/^"|"$/g, ''));
      if (cols.length < required.length) continue;

      const nom = cols[idx('nom')];
      const matricule = cols[idx('matricule')];
      const email = cols[idx('email')];
      const faculte = cols[idx('faculte')];
      const departement = cols[idx('departement')];
      const niveau = cols[idx('niveau')];

      if (!nom || !matricule) {
        erreurs.push(`Ligne ${i + 1} : nom ou matricule manquant`);
        continue;
      }

      etudiants.push({
        id: Date.now() + i,
        nom, matricule, email, faculte, departement, niveau,
        actif: true
      });
    }

    if (etudiants.length === 0) {
      this.importErreur = `Aucun étudiant valide trouvé. ${erreurs.join(' | ')}`;
      return;
    }

    this.importPreview = etudiants;
    if (erreurs.length > 0) {
      this.importErreur = `⚠️ ${erreurs.length} ligne(s) ignorée(s) : ${erreurs.slice(0, 3).join(' | ')}${erreurs.length > 3 ? '...' : ''}`;
    }
  }

  confirmerImport() {
    if (this.importPreview.length === 0) return;
    const liste = this.dataService.etudiants;
    this.importPreview.forEach(e => liste.push(e));
    this.dataService.etudiants = liste;
    this.importSucces = `✅ ${this.importPreview.length} étudiant(s) importé(s) avec succès !`;
    this.importPreview = [];
  }

  telechargerModele() {
    const header = 'nom;matricule;email;faculte;departement;niveau';
    const exemple = 'Tagny Fred Alvaro;25G2479;alvaro@gmail.com;Faculté des Sciences (FS);Informatique;Licence 1';
    const contenu = `${header}\n${exemple}\n`;
    const blob = new Blob([contenu], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'modele_etudiants.csv';
    a.click();
    URL.revokeObjectURL(url);
  }
}