import { describe, expect, it } from 'vitest';

import { formatMm, fromTenthsOfMm, toTenthsOfMm } from '../../src/domain/units';

describe('conversão para décimos de milímetro', () => {
  it.each([
    [0.1, 1],
    [16.1, 161],
    [0.1 + 0.2, 3],
    [-2.5, -25],
  ])('converte %s mm para %i décimos', (millimetres, expected) => {
    expect(toTenthsOfMm(millimetres)).toBe(expected);
  });

  it('rejeita valores não finitos', () => {
    expect(() => toTenthsOfMm(Number.NaN)).toThrow(RangeError);
    expect(() => toTenthsOfMm(Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });
});

describe('conversão para milímetros', () => {
  it('recupera o valor decimal para cálculos e renderização', () => {
    expect(fromTenthsOfMm(161)).toBe(16.1);
  });

  it('rejeita valores internos não inteiros', () => {
    expect(() => fromTenthsOfMm(1.5)).toThrow(RangeError);
  });
});

describe('formatação', () => {
  it('exibe uma casa decimal no locale do projeto', () => {
    expect(formatMm(161)).toBe('16,1 mm');
  });
});
