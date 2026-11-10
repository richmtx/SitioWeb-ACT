import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cotizacion-datos',
  imports: [FormsModule],
  templateUrl: './datos.component.html',
  styleUrl: './datos.component.css'
})
export class CotizacionDatosComponent {
  enviar(): void {
    // TODO: destino de la solicitud pendiente de definir con el cliente.
  }
}
