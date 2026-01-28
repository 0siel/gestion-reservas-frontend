import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router'; // Importa aquí
import { Auth } from '../../../services/auth';
import { Roles } from '../../../constants/Roles';

@Component({
  selector: 'app-navbar', // O el nombre que uses
  standalone: true,
  imports: [RouterLink, RouterLinkActive], // Agrégalos aquí
  templateUrl: './navbar.html'
})
export class Navbar { 
  username: string | null = null;
  showMenuAdmin: boolean = false;

  constructor(private authService: Auth) {}

  ngOnInit(): void {
    this.username = this.authService.getUsername();
    if(this.authService.hasRole(Roles.ADMIN)) {
      this.showMenuAdmin = true;
    }
  }

  logout(): void {
    this.authService.logout();
  }
}