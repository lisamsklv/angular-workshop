import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TripList } from '../../components/trip-list/trip-list';

@Component({
    selector: 'page-trip-overview',
    templateUrl: './trip-overview.html',
    styleUrl: './trip-overview.css',
    imports: [TripList],
})
export class TripOverviewPage {
    private router = inject(Router);

    createTrip() {
        this.router.navigate(['/trip-form']);
    }
}