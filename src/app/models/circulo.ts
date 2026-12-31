import { FiguraGeometrica } from './figura-geometrica';

export class Circulo extends FiguraGeometrica {
  radio: number;

  constructor(radio: number) {
    super('Círculo');
    this.radio = radio;
  }

  calcularPerimetro(): number {
    return 2 * 3.1416 * this.radio;
  }
}