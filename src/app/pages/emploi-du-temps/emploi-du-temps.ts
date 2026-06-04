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

  couleurs = [
    '#e3f2fd', '#fce4ec', '#e8f5e9', '#fff3e0', '#f3e5f5',
    '#e0f7fa', '#fff8e1', '#e8eaf6', '#f1f8e9', '#fbe9e7'
  ];

  currentSlot: SlotItem = this.emptySlot();

  constructor(public dataService: DataService) {}

  ngOnInit() {
    const data = localStorage.getItem('emploi');
    this.slotsList = data ? JSON.parse(data) : [];
  }

  get nomCours() { return this.dataService.getNomCours(); }

  emptySlot(): SlotItem {
    return { id: 0, cours: '', jour: 'Lundi', heureDebut: '07:05 - 09:55', heureFin: '', salle: '', semestre: 'Semestre 1' };
  }

  getSlots(jour: string, heure: string): SlotItem[] {
    return this.slotsList.filter(s =>
      s.jour === jour &&
      s.heureDebut === heure &&
      s.semestre === this.semestreActif
    );
  }

  getColor(cours: string): string {
    const index = this.nomCours.indexOf(cours) % this.couleurs.length;
    return this.couleurs[index >= 0 ? index : 0];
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
