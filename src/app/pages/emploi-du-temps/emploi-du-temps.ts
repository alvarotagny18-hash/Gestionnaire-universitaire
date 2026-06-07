import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Sidebar } from '../../shared/sidebar/sidebar';
import { DataService } from '../../services/data';
import { Navbar } from '../../shared/navbar/navbar';

interface SlotItem {
  id: number;
  cours: string;
  type: string; // CM, TD, TP
  jour: string;
  heureDebut: string;
  heureFin: string;
  salle: string;
  semestre: string;
}

@Component({
  selector: 'app-emploi-du-temps',
  imports: [
    Sidebar,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    Navbar
  ],
  templateUrl: './emploi-du-temps.html',
  styleUrl: './emploi-du-temps.scss',
})
export class EmploiDuTemps implements OnInit {
  semestreActif = 'Semestre 1';
  showForm = false;
  slotsList: SlotItem[] = [];

  jours = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
  heures = ['07:05 - 09:55', '10:05 - 12:55', '13:05 - 15:55', '16:05 - 18:55', '19:05 - 21:55'];
  typesSeance = ['CM', 'TD', 'TP'];

  currentSlot: SlotItem = this.emptySlot();

  constructor(public dataService: DataService) {}

  ngOnInit() {
    const data = localStorage.getItem('emploi');
    this.slotsList = data ? JSON.parse(data) : [];
  }

  get nomCours() { return this.dataService.getNomCours(); }

  emptySlot(): SlotItem {
    return { id: 0, cours: '', type: '', jour: '', heureDebut: '', heureFin: '', salle: '', semestre: '' };
  }

  getSlots(jour: string, heure: string): SlotItem[] {
    return this.slotsList.filter(s =>
      s.jour === jour &&
      s.heureDebut === heure &&
      s.semestre === this.semestreActif
    );
  }

  // Couleur selon le type de séance
  getColorByType(type: string): string {
    if (type === 'CM') return '#e3f2fd'; // bleu clair
    if (type === 'TD') return '#e8f5e9'; // vert clair
    if (type === 'TP') return '#fff3e0'; // orange clair
    return '#f5f5f5';
  }

  getBorderByType(type: string): string {
    if (type === 'CM') return '#1a237e';
    if (type === 'TD') return '#2e7d32';
    if (type === 'TP') return '#e65100';
    return '#7c4dff';
  }

  openForm() {
    this.showForm = true;
    this.currentSlot = this.emptySlot();
  }

  closeForm() {
    this.showForm = false;
  }

  saveSlot() {
    this.currentSlot.id = Date.now();
    this.slotsList.push({ ...this.currentSlot });
    localStorage.setItem('emploi', JSON.stringify(this.slotsList));
    this.closeForm();
  }

  deleteSlot(id: number) {
    this.slotsList = this.slotsList.filter(s => s.id !== id);
    localStorage.setItem('emploi', JSON.stringify(this.slotsList));
  }
}
