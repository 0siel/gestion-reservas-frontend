import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; 
import { Navbar } from '../navbar/navbar';
import { Footer } from '../footer/footer';
// Ajusta la ruta a tu footer

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterOutlet, Navbar, Footer], // Importa los componentes y el outlet
  templateUrl: './dashboard.html'
})
export class Dashboard { }