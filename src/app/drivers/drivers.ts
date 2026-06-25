import { Component, inject} from '@angular/core';
import { F1_DRIVERS } from '../drivers';
import { DriversInfo } from './drivers-info/drivers-info';
import { DriversService,F1Pilot } from './drivers.service';

@Component({
  selector: 'app-drivers',
  imports: [DriversInfo],
  templateUrl: './drivers.html',
  styleUrl: './drivers.css',
  standalone: true,
})
export class Drivers {
  private driverService = inject(DriversService);
  pilotak: F1Pilot[] = this.driverService.getPilots();

 
  kivalasztottPilot?: F1Pilot; 

  kivalasztPilot(pilot: F1Pilot) {
    this.kivalasztottPilot = pilot;
  }
}
