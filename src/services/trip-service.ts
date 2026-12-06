import { Injectable, signal } from '@angular/core';

export interface Trip {
  id: number;
  name: string;
  description: string;
  date: string;
}

const STORAGE_KEY = 'trips';

@Injectable({
  providedIn: 'root',
})
export class TripService {
  private trips = signal<Trip[]>(this.load());
  readonly allTrips = this.trips.asReadonly();

  getTrips(): Trip[] {
    return this.trips();
  }

  getTrip(id: Trip['id']): Trip | undefined {
    return this.getTrips().find(trip => trip.id === id);
  }

  addTrip(trip: Omit<Trip, 'id'>) {
    const current = this.trips();
    const nextId = current.length ? Math.max(...current.map(t => t.id)) + 1 : 1;
    this.update([...current, { ...trip, id: nextId }]);
  }

  removeTrip(id: Trip['id']) {
    this.update(this.trips().filter(trip => trip.id !== id));
  }

  private update(trips: Trip[]) {
    this.trips.set(trips);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
  }

  private load(): Trip[] {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Trip[]) : [];
  }
}