export const calculateTaxable = (qty, price) =>
  Number(qty) * Number(price);

export const calculateGST = (taxable, rate) =>
  (Number(taxable) * Number(rate)) / 100;

export const calculateTotals = (items) => {
  let subtotal = 0;
  let totalGST = 0;

  items.forEach((item) => {
    const taxable = calculateTaxable(item.qty, item.unitPrice);
    const gstAmt = calculateGST(taxable, item.gstRate);

    subtotal += taxable;
    totalGST += gstAmt;
  });

  return { subtotal, totalGST };
};