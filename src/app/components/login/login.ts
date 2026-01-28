import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms'; // Necesario para ngModel
import { CommonModule } from '@angular/common'; // Necesario para *ngIf
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true, // Asegúrate de que sea standalone si no usas NgModules
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  
  username: string = '';
  password: string = '';
  error: string = '';

  constructor(private router: Router, private authService: Auth ) {}

  ngOnInit(): void {
    // Eliminamos el error de "Method not implemented" para que no truene al cargar
    this.router.navigate(['/dashboard']);
  }

  onLogin(): void {
    this.authService.login(this.username, this.password).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: (err) => {this.error = 'Error de autenticación: ' + err.message;}
    })
    
    // Aquí conectarás con tu Auth Service para obtener el token del puerto 9000
  }
}