import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { IGenero } from '../../interface/generointerface';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-creargenero',
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, MatDividerModule, MatIconModule],
  templateUrl: './creargenero.html',
  styleUrl: './creargenero.css',
})
export class Creargenero {
  @Input() InputGenero?: IGenero;
  @Output() posteoFormulario = new EventEmitter<IGenero>

  ngOnInit(): void {
    if(this.InputGenero){
      this.form.patchValue({nombre: this.InputGenero.nombre});
    }  
  }

  private formbuilder = inject(FormBuilder);
  form = this.formbuilder.group({
    nombre: ['', { validators: [Validators.required], }],
  });

    obtenerMensajeError() {
      const error = this.form.controls.nombre;
      if (error.hasError('required')) {
        return "El campo nombre es requerido"
      } else {
        return "";
      }
    }

    guardar(){
      console.log(this.form.value.nombre);
      let genero: IGenero ={
        idGenero: this.InputGenero?.idGenero,
        nombre :this.form.value.nombre ?? '' 
      }
      this.posteoFormulario.emit(genero);
    }

}
