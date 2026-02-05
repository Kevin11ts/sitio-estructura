import { Component, OnInit, ElementRef, ViewChildren, QueryList, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inicio.html',
  styleUrls: ['./inicio.css']
})
export class Inicio implements OnInit, AfterViewInit {
  // QueryList para seleccionar todos los elementos que tienen clases de animación
  @ViewChildren('*.reveal-scale, *.reveal-text, *.reveal-fade, *.reveal-slide-up')
  animatedElements!: QueryList<ElementRef>;

  constructor(private elementRef: ElementRef) { }

  ngOnInit(): void {
    // Puedes cargar datos del Barcelona aquí si los tuvieras
  }

  ngAfterViewInit(): void {
    this.setupIntersectionObserver();
  }

  setupIntersectionObserver(): void {
    const observerOptions = {
      root: null, // El viewport
      rootMargin: '0px',
      threshold: 0.2 // Cuando el 20% del elemento sea visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // Si quieres que la animación solo se reproduzca una vez, descomenta la siguiente línea:
          // observer.unobserve(entry.target);
        } else {
          // Si quieres que la animación se revierta al salir del viewport:
          // entry.target.classList.remove('is-visible');
        }
      });
    }, observerOptions);

    // Observar todos los elementos que tienen clases de animación
    this.animatedElements.forEach(el => observer.observe(el.nativeElement));
  }
}