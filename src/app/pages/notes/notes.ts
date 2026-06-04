import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { NgClass } from '@angular/common';
import { Sidebar } from '../../shared/sidebar/sidebar';
import { DataService, NoteItem } from '../../services/data';
import { Navbar } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-notes',
  imports: [
    Sidebar,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    NgClass,
    Navbar
  ],
  templateUrl: './notes.html',
  styleUrl: './notes.scss',
})
export class Notes implements OnInit {
  searchText = '';
  showForm = false;
  isEditing = false;
  notesList: NoteItem[] = [];

  constructor(public dataService: DataService) {}

  ngOnInit() {
    this.notesList = [...this.dataService.notesList];
  }

  get nomEtudiants() { return this.dataService.getNomEtudiants(); }
  get nomCours() { return this.dataService.getNomCours(); }

  currentNote: NoteItem = this.emptyNote();

  emptyNote(): NoteItem {
    return { id: 0, etudiant: '', matiere: '', note: 0, semestre: 'Semestre 1' };
  }

  filteredNotes() {
    if (!this.searchText) return this.notesList;
    return this.notesList.filter(n =>
      n.etudiant.toLowerCase().includes(this.searchText.toLowerCase()) ||
      n.matiere.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  getMention(note: number): { label: string, classe: string } {
    if (note >= 16) return { label: 'Très Bien', classe: 'mention-tb' };
    if (note >= 14) return { label: 'Bien', classe: 'mention-b' };
    if (note >= 12) return { label: 'Assez Bien', classe: 'mention-ab' };
    if (note >= 10) return { label: 'Passable', classe: 'mention-p' };
    return { label: 'Insuffisant', classe: 'mention-i' };
  }

  getMoyenneGenerale(): string {
    if (this.notesList.length === 0) return '0.00';
    const total = this.notesList.reduce((sum, n) => sum + n.note, 0);
    return (total / this.notesList.length).toFixed(2);
  }

  getNbAdmis(): number {
    return this.notesList.filter(n => n.note >= 10).length;
  }

  getNbRecales(): number {
    return this.notesList.filter(n => n.note < 10).length;
  }

  getMeilleureNote(): number {
    if (this.notesList.length === 0) return 0;
    return Math.max(...this.notesList.map(n => n.note));
  }

  openForm() {
    this.showForm = true;
    this.isEditing = false;
    this.currentNote = this.emptyNote();
  }

  closeForm() {
    this.showForm = false;
  }

  saveNote() {
    if (this.isEditing) {
      const index = this.notesList.findIndex(n => n.id === this.currentNote.id);
      this.notesList[index] = { ...this.currentNote };
    } else {
      this.currentNote.id = Date.now();
      this.notesList.push({ ...this.currentNote });
    }
    this.dataService.notesList = this.notesList;
    this.closeForm();
  }

  editNote(note: NoteItem) {
    this.currentNote = { ...note };
    this.isEditing = true;
    this.showForm = true;
  }

  deleteNote(id: number) {
    this.notesList = this.notesList.filter(n => n.id !== id);
    this.dataService.notesList = this.notesList;
  }
}