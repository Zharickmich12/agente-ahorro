import { Controller, Post, Body } from '@nestjs/common';
import { AhorroService } from './ahorro.service';

@Controller()
export class AhorroController {
    constructor(private readonly ahorroService: AhorroService) {}

  @Post('ingresos')
  registrarIngreso(
    @Body()
    datos: {
      ingreso: number;
      porcentaje: number;
      gastosFijos: number;
      gastosExtra: number;
    },
  ) {
    return this.ahorroService.calcularPropuesta(
      datos.ingreso,
      datos.porcentaje,
      datos.gastosFijos,
      datos.gastosExtra,
    );
  }
}
