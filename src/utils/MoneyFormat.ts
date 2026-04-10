export const MoneyFormat = {
  mxn(amount: number): string {
    try {
      return new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN',
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      }).format(amount);
    } catch {
      // Fallback simple
      return `$${amount.toFixed(2)}`;
    }
  },
};
