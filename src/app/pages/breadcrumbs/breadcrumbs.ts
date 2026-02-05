import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-breadcrumbs',
  imports: [CommonModule],
  standalone: true, // <--- 2. Asegúrate de que sea standalone (o quita esto si usas NgModules)
  templateUrl: './breadcrumbs.html',
  styleUrl: './breadcrumbs.css',
})
export class Breadcrumbs {


  // Estado inicial: Estamos en 'Inicio'
  currentLevel: number = 0; 
  
  // Datos simulados para la demo
  currentSection: string = 'Inicio';
  
  // Función para navegar "profundo"
  navigateTo(level: number, name: string) {
    this.currentLevel = level;
    this.currentSection = name;
  }
  
  // Función para volver atrás usando el breadcrumb
  resetToHome() {
    this.navigateTo(0, 'Inicio');
  }
  
  resetToProducts() {
    this.navigateTo(1, 'Productos');
  }

  resetToCategory() {
    this.navigateTo(2, 'Tecnología');
  }
}