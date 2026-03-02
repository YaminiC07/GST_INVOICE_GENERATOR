export const validateGSTIN = (gstin) => {
  return /^[0-9A-Z]{15}$/.test(gstin);
};