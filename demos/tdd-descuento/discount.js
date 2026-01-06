const applyDiscount = (amount) =>
  amount > 300 ? amount * 0.9 : amount;

module.exports = applyDiscount;
