import { Injectable } from '@nestjs/common';

@Injectable()
export class AhorroService {
  calcularPropuesta(
    ingreso: number,
    porcentaje: number,
    gastosFijos: number,
    gastosExtra: number,
  ) {
    const meta = ingreso * (porcentaje / 100);
    const disponible = ingreso - gastosFijos - gastosExtra;
    const monto = Math.max(0, Math.min(meta, disponible));

    return { meta, disponible, monto, pendiente: meta - monto };
  }
}
