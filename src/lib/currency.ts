export const currencies = ["USD", "AUD", "NZD"] as const;
export type Currency = (typeof currencies)[number];

export const currencyNames: Record<Currency, string> = {
  USD: "US Dollar",
  AUD: "Australian Dollar",
  NZD: "New Zealand Dollar",
};

export const formatAmount = (amount: number) => amount.toLocaleString("en-US");