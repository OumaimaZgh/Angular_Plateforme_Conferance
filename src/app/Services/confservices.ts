import { Injectable, computed, signal } from '@angular/core';
import { Conference } from '../Models/conference.model';

@Injectable({
  providedIn: 'root',
})
export class Confservices {
  private readonly _conferences = signal<Conference[]>([
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Les nouveautés d’Angular 21.',
      date: new Date('2027-11-15'),
      place: 'Tunis',
      maxParticipants: 100,
      nbParticipants: 75,
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur les signals.',
      date: new Date('2027-11-30'),
      place: 'Ariana',
      maxParticipants: 50,
      nbParticipants: 44,
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Les tendances du développement web.',
      date: new Date('2027-11-20'),
      place: 'Sousse',
      maxParticipants: 80,
      nbParticipants: 80,
    },
  ]);

  // ---------- données ----------
  readonly conferences = this._conferences.asReadonly();
  readonly size = computed(() => this._conferences().length);
  readonly today = new Date();

  // ---------- état de l'interface partagé ----------
  readonly search = signal('');                       // modifiable par les composants
  readonly selectedId = signal<number | null>(null);

  // ---------- dérivés ----------
  readonly filteredConferences = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this._conferences().filter(c => c.title.toLowerCase().includes(term));
  });

  readonly selectedConference = computed(() =>
    this._conferences().find(c => c.id === this.selectedId()) ?? null
  );

  // ---------- méthodes ----------
  buttonColor(remaining: number): string {
    return remaining === 0 ? 'red' : remaining < 10 ? 'orange' : 'green';
  }

  select(id: number): void {
    this.selectedId.set(id);
  }

  register(id: number): void {
    this._conferences.update(list =>
      list.map(c =>
        c.id === id && c.nbParticipants < c.maxParticipants
          ? { ...c, nbParticipants: c.nbParticipants + 1 }
          : c
      )
    );
  }
}