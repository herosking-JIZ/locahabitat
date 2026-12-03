import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  protected readonly nomApp = 'Locahabitat';
  protected readonly slogan = 'Trouvez votre logement au Burkina Faso';
}
