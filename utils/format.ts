export const formatCurrency = (n: number) =>
  n.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 2 });

export const formatDateReadable = (iso: string) => {
  const d = new Date(iso);
  return d.toLocaleDateString();
};