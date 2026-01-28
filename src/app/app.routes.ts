import { Routes } from '@angular/router';
import { Huespedes } from './components/huespedes/huespedes';
import { Dashboard } from './components/common/dashboard/dashboard';
import { Habitaciones } from './components/habitaciones/habitaciones';
import { Login } from './components/login/login';
import { Auth } from './services/auth';
import { Roles } from './constants/Roles';
import { Usuarios } from './components/usuarios/usuarios';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [

    {path: '', redirectTo: 'login', pathMatch: 'full'},
    {path: 'login', component: Login},
    {
        path: 'dashboard', 
        component: Dashboard, canActivate: [AuthGuard], 
        children: [
            { path: 'huespedes', component: Huespedes, canActivate: [AuthGuard] },
            { path: 'habitaciones', component: Habitaciones, canActivate: [AuthGuard] },
            {path: 'usuarios', component: Usuarios, canActivate: [AuthGuard], data: { roles: [Roles.ADMIN] }}, // Agrega esta
             // Agrega esta
        ], 
    },
    { path: '**', redirectTo: 'dashboard' }

];
