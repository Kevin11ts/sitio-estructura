import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // <--- 1. Importa esto

@Component({
  selector: 'app-error-404',
  standalone: true,
  imports: [RouterLink], // <--- 2. Agrégalo aquí para habilitar la navegación
  templateUrl: './error-404.html',
  styleUrl: './error-404.css',
})
export class Error404 {

}