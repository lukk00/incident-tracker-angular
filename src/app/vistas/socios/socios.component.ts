import { Component } from '@angular/core';
import { PerfilSocioComponent } from "./perfil-socio/perfil-socio.component";
import { ListaMiembrosComponent } from "./lista-miembros/lista-miembros.component";
import { TarjetaAccesoComponent } from "./tarjeta-acceso/tarjeta-acceso.component";
import { EstadisticasAsistenciaComponent } from "./estadisticas-asistencia/estadisticas-asistencia.component";
import { RenovacionMembresiaComponent } from "./renovacion-membresia/renovacion-membresia.component";

@Component({
  selector: 'app-socios',
  standalone: true,
  imports: [PerfilSocioComponent, ListaMiembrosComponent, TarjetaAccesoComponent, EstadisticasAsistenciaComponent, RenovacionMembresiaComponent],
  templateUrl: './socios.component.html',
  styleUrl: './socios.component.css'
})
export class SociosComponent {

}
