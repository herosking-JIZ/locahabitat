import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { LogementCard } from './components/logement-card/logement-card';
import { Header } from './components/header/header';
import { Logement } from './models/logement.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LogementCard, RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly nomApp: string = "Locahabitat";
  protected readonly slogan: string = "Trouver votre logement au Burkina Faso";
}