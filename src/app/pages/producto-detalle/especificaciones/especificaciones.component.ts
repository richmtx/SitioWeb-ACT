import { Component, computed, input } from '@angular/core';
import { GrupoEspec } from '../../../models/producto';

@Component({
  selector: 'app-detalle-especificaciones',
  templateUrl: './especificaciones.component.html',
  styleUrl: './especificaciones.component.css'
})
export class DetalleEspecificacionesComponent {
  readonly grupos = input.required<GrupoEspec[]>();

  /** Índices a ancho completo: los marcados y los que quedarían solos en su renglón.
      En TS y no con nth-child: un grupo ancho a media lista cambia la paridad de los siguientes */
  protected readonly completos = computed(() => {
    const completos = new Set<number>();
    let solo: number | null = null;

    this.grupos().forEach((g, i) => {
      if (g.anchoCompleto) {
        if (solo !== null) completos.add(solo);
        completos.add(i);
        solo = null;
      } else {
        solo = solo === null ? i : null;
      }
    });
    if (solo !== null) completos.add(solo);

    return completos;
  });
}
