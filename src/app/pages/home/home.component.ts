import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // 👈 Importa o RouterModule

@Component({
  selector: 'app-home',
  standalone: true, // 👈 Declara como standalone
  imports: [
    RouterModule // 👈 Necessário para routerLink funcionar
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  quantity = 1;
  Math = Math;
}
