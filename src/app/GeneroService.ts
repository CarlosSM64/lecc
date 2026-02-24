import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { IGenero } from "./interface/generointerface";
import { Observable } from "rxjs";


@Injectable({
    providedIn: 'root'
})

export class generoservice {
    private http = inject(HttpClient);
    url="http://cine.runasp.net/api/Generos"

    ObtenerGeneros(): Observable<IGenero[]>{
        return this.http.get<IGenero[]>(this.url);
    }

    GuardarGenero(genero: IGenero): Observable<IGenero>{
    return this.http.post<IGenero>(this.url,genero);
    }

//   EditarGenero(genero: IGenero): Observable<IGenero>{
//     return this.http.put<IGenero>(`${this.url}/${genero.idGenero}`,genero);
//   }

    EliminarGenero(id: number): Observable<IGenero>{
     return this.http.delete(`${this.url}/${id}`);
    }
}