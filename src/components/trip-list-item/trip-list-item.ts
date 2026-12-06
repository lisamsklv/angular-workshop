import { Component, computed, inject, input, output, signal, Signal } from '@angular/core';  // NEW: added `inject`
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Trip, TripService } from '../../services/trip-service';  // NEW: added `TripService`

@Component({
    selector: 'app-trip-list-item',
    templateUrl: './trip-list-item.html',
    styleUrl: './trip-list-item.css',
    imports: [RouterLink, DatePipe],
})
export class TripListItem {
    private tripService = inject(TripService);  // NEW: gives this component access to the service

    trip = input.required<Trip>();
    onShowDate = output();
    isTripInPast: Signal<boolean> = computed(() => this.trip().date < new Date().toISOString())

    getTripLink(): string {
        return `/trip-detail/${this.trip().id}`;
    }

    showDate(trip: Trip): void {
        alert(trip.date);
        this.onShowDate.emit();
    }

    // NEW: removes this item's trip from the service (and LocalStorage)
    onDelete(): void {
        this.tripService.removeTrip(this.trip().id);
    }
}