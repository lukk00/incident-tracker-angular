import { Component } from '@angular/core';
import { FormularioRegistroComponent } from "./formulario-registro/formulario-registro.component";
import { SeleccionHorariosComponent } from "./seleccion-horarios/seleccion-horarios.component";
import { NivelesNatacionComponent } from "./niveles-natacion/niveles-natacion.component";
import { TerminosCondicionesComponent } from "./terminos-condiciones/terminos-condiciones.component";
import { ResumenInscripcionComponent } from "./resumen-inscripcion/resumen-inscripcion.component";

@Component({
  selector: 'app-inscripciones',
  standalone: true,
  imports: [FormularioRegistroComponent, SeleccionHorariosComponent, NivelesNatacionComponent, TerminosCondicionesComponent, ResumenInscripcionComponent],
  templateUrl: './inscripciones.component.html',
  styleUrl: './inscripciones.component.css'
})
export class InscripcionesComponent {

}
