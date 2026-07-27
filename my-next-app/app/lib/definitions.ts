export type User = {
  id: string;
  name?: string | null;
  email: string;
  password: string;
};

export type CustomerField = {
  id: string;
  name: string;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  image_url: string;
};

export type FormattedCustomersTable = {
  id: string;
  name: string;
  email: string;
  image_url: string;
  total_invoices: number;
  total_pending: string;
  total_paid: string;
};

