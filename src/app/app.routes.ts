import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { Navbar } from './navbar/navbar';
import { Genero } from './genero/genero';
import { Creargenero } from './genero/creargenero/creargenero';
import { Editargenero } from './genero/editargenero/editargenero';

export const routes: Routes = [
    { path: '', redirectTo: 'inicio', pathMatch: 'full'},
    { path: 'navbar', component: Navbar},
    { path: 'inicio', component: Inicio},
    { path: 'genero', component: Genero},
    { path: 'creargenero', component: Creargenero},
    { path: 'editargenero/:id', component: Editargenero},
    { path: '**', redirectTo: 'inicio'}
];
