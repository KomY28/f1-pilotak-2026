import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-drivers-info',
  imports: [],
  templateUrl: './drivers-info.html',
  styleUrl: './drivers-info.css',
  standalone: true,
})
export class DriversInfo {
  @Input ({required: true}) pilot: any;
}
