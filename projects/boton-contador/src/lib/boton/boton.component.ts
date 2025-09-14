import { Component } from '@angular/core';

@Component({
  selector: 'lib-boton',
  templateUrl: './boton.component.html',
  styleUrls: ['./boton.component.css'],
  standalone: true
})
export class BotonComponent {
  contador = 0;
  incrementar() { this.contador++; }
}
