const applyDiscount = require('./discount');

describe('applyDiscount - Ciclo TDD', () => {

  test('NO aplica descuento si el monto es menor o igual a 300', () => {
    expect(applyDiscount(300)).toBe(300);
    expect(applyDiscount(250)).toBe(250);
  });

  test('Aplica 10% de descuento si el monto es mayor a 300', () => {
    expect(applyDiscount(400)).toBe(360);
  });

});
