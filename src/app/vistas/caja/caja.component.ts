import { Component } from '@angular/core';
import { EmisionReciboComponent } from "./emision-recibo/emision-recibo.component";
import { MetodosPagoComponent } from "./metodos-pago/metodos-pago.component";
import { CuadreDiarioComponent } from "./cuadre-diario/cuadre-diario.component";
import { HistorialPagosComponent } from "./historial-pagos/historial-pagos.component";
import { RegistroPagoComponent } from "./registro-pago/registro-pago.component";

@Component({
  selector: 'app-caja',
  standalone: true,
  imports: [EmisionReciboComponent, MetodosPagoComponent, CuadreDiarioComponent, HistorialPagosComponent, RegistroPagoComponent],
  templateUrl: './caja.component.html',
  styleUrl: './caja.component.css'
})
export class CajaComponent {

}
