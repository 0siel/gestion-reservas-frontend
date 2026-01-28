import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-habitaciones',
  imports: [CurrencyPipe],
  templateUrl: './habitaciones.html',
  styleUrl: './habitaciones.css',

  
})
export class Habitaciones {
  habitaciones = [
    { id: 101, numero: '101', tipo: 'Sencilla', precio: 500 },
    { id: 102, numero: '102', tipo: 'Doble', precio: 800 },
  ];

  modalText: string = 'Registrar Habitacion';
}
