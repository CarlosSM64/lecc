import { Component, inject, OnInit } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { IGenero } from '../interface/generointerface';
import { RouterLink } from "@angular/router";
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { generoservice } from '../GeneroService';

@Component({
  selector: 'app-genero',
  imports: [MatTableModule, RouterLink, MatButtonModule, MatDividerModule, MatIconModule],
  templateUrl: './genero.html',
  styleUrl: './genero.css',
})


export class Genero implements OnInit{
  private generoservice = inject(generoservice);

  ngOnInit(): void {
    this.ObtenerGenero();
  }
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  ObtenerGenero(){
    this.generoservice.ObtenerGeneros().subscribe( data =>{
      console.log(data);
      this.dataSource.data = data;
    })
  }

   eliminarGenero(id: number){
    console.log(id);
    this.generoservice.EliminarGenero(id).subscribe(data =>{

    });
  }

  displayedColumns: string[] = ['idGenero', 'nombre', 'acciones'];
  dataSource = new MatTableDataSource();
  
}