import { Component, signal, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './avatar.html',
  styleUrls: ['./avatar.scss'], 
})
export class AvatarComponent {
  
  colorFondo: WritableSignal<string> = signal<string>('#3498db');
  tamano: WritableSignal<number> = signal<number>(150); 
  tieneLentes: WritableSignal<boolean> = signal<boolean>(false);
  tipoExpresion: WritableSignal<number> = signal<number>(1); 
  nombrePersona: WritableSignal<string> = signal<string>('');
  giro: WritableSignal<boolean> = signal<boolean>(false);

  cambiarColor(event: Event) {
    const input = event.target as HTMLInputElement;
    this.colorFondo.set(input.value);
  }

  cambiarTamano(event: Event) {
    const input = event.target as HTMLInputElement;
    this.tamano.set(Number(input.value));
  }

  toggleLentes() {
    this.tieneLentes.update(flag => !flag);
  }

  setExpresion(event: Event) {
    const input = event.target as HTMLSelectElement | HTMLInputElement;
    this.tipoExpresion.set(Number(input.value));
  }

  cambiarNombre(event: Event) {
    const input = event.target as HTMLSelectElement;
    this.nombrePersona.set(input.value);
  }

  Giro() {
    this.giro.update(v => !v);
  }
}