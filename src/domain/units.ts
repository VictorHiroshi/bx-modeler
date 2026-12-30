export const TENTHS_PER_MM = 10;

const millimetreFormatter = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

/** Converte milímetros para a unidade inteira usada no estado do domínio. */
export function toTenthsOfMm(value: number): number {
  if (!Number.isFinite(value)) {
    throw new RangeError('A medida deve ser um número finito.');
  }

  return Math.round(value * TENTHS_PER_MM);
}

/** Converte décimos de milímetro para o valor usado pela cena e pelos cálculos. */
export function fromTenthsOfMm(value: number): number {
  if (!Number.isSafeInteger(value)) {
    throw new RangeError('A medida interna deve ser um inteiro seguro.');
  }

  return value / TENTHS_PER_MM;
}

export function formatMm(valueInTenths: number): string {
  return `${millimetreFormatter.format(fromTenthsOfMm(valueInTenths))} mm`;
}
