import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./header/header";
import { Drivers } from "./drivers/drivers";



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Drivers],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('f1-pilotak');
}
