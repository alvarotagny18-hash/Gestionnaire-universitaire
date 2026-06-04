import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { NgClass } from '@angular/common';
import { Sidebar } from '../../shared/sidebar/sidebar';
import { DataService, Etudiant, NoteItem } from '../../services/data';
import { Navbar } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-bulletins',
  imports: [
    Sidebar,
    FormsModule,
    MatFormFieldModule,
    MatSelectModule,
    NgClass,
    Navbar
  ],
  templateUrl: './bulletins.html',
  styleUrl: './bulletins.scss',
})
export class Bulletins implements OnInit {
  etudiants: Etudiant[] = [];
  etudiantSelectionne: Etudiant | null = null;
  semestreSelectionne = 'Tous';
  notesBulletin: NoteItem[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.etudiants = this.dataService.etudiants;
  }

  chargerBulletin() {
    if (!this.etudiantSelectionne) return;
    const toutesNotes = this.dataService.notesList.filter(
      n => n.etudiant === this.etudiantSelectionne!.nom
    );
    if (this.semestreSelectionne === 'Tous') {
      this.notesBulletin = toutesNotes;
    } else {
      this.notesBulletin = toutesNotes.filter(
        n => n.semestre === this.semestreSelectionne
      );
    }
  }

  getMoyenne(): number {
    if (this.notesBulletin.length === 0) return 0;
    const total = this.notesBulletin.reduce((sum, n) => sum + n.note, 0);
    return Math.round((total / this.notesBulletin.length) * 100) / 100;
  }

  getMention(note: number): { label: string, classe: string } {
    if (note >= 16) return { label: 'Très Bien', classe: 'mention-tb' };
    if (note >= 14) return { label: 'Bien', classe: 'mention-b' };
    if (note >= 12) return { label: 'Assez Bien', classe: 'mention-ab' };
    if (note >= 10) return { label: 'Passable', classe: 'mention-p' };
    return { label: 'Insuffisant', classe: 'mention-i' };
  }
}
