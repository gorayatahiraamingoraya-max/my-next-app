import { sql } from '@vercel/postgres';
import { unstable_noStore as noStore } from 'next/cache';

export type CustomerField = {
  id: string;
  name: string;
};

export async function fetchCustomers(): Promise<CustomerField[]> {
  try {
    const data = await sql<CustomerField>`
      SELECT
        id,
        name
      FROM customers
      ORDER BY name ASC
    `;
    return data.rows;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export type Revenue = {
  month: string;
  amount: number;
};

export type LatestInvoice = {
  id: string;
  customer: string;
  amount: string;
  status: string;
};

export async function fetchRevenue() {
  return [
    { month: 'Jan', amount: 1200 },
    { month: 'Feb', amount: 1500 },
    { month: 'Mar', amount: 1800 },
    { month: 'Apr', amount: 1300 },
    { month: 'May', amount: 1650 },
    { month: 'Jun', amount: 1900 },
  ];
}

export async function fetchLatestInvoices() {
  noStore();
  // Network delay simulate karne ke liye:
  console.log('Fetching revenue data...');
  await new Promise((resolve) => setTimeout(resolve, 3000));
  console.log('Data fetch complete after 3 seconds.');
  return [
    { id: 'inv-001', customer: 'Acme Corp', amount: '$2,400', status: 'Paid' },
    { id: 'inv-002', customer: 'Pixel Labs', amount: '$1,800', status: 'Pending' },
    { id: 'inv-003', customer: 'Blue Ocean', amount: '$950', status: 'Paid' },
    { id: 'inv-004', customer: 'Solaris', amount: '$1,200', status: 'Pending' },
    { id: 'inv-005', customer: 'Luna Tech', amount: '$1,600', status: 'Paid' },
  ];
}

export async function fetchCardData() {
  return {
    numberOfInvoices: 128,
    numberOfCustomers: 34,
    totalPaidInvoices: '$42,300',
    totalPendingInvoices: '$8,900',
  };
}

export async function fetchFilteredCustomers(query: string) {
  noStore();
  try {
    const data = await sql`
      SELECT
        customers.id,
        customers.name,
        customers.email,
        customers.image_url,
        COUNT(invoices.id) AS total_invoices,
        SUM(CASE WHEN invoices.status = 'pending' THEN invoices.amount ELSE 0 END) AS total_pending,
        SUM(CASE WHEN invoices.status = 'paid' THEN invoices.amount ELSE 0 END) AS total_paid
      FROM customers
      LEFT JOIN invoices ON customers.id = invoices.customer_id
      WHERE
        customers.name ILIKE ${'%' + query + '%'} OR
        customers.email ILIKE ${'%' + query + '%'}
      GROUP BY customers.id, customers.name, customers.email, customers.image_url
      ORDER BY customers.name ASC
    `;

    const customers = data.rows.map((customer) => ({
      ...customer,
      total_invoices: Number(customer.total_invoices),
      total_pending: (Number(customer.total_pending) / 100).toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD',
      }),
      total_paid: (Number(customer.total_paid) / 100).toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD',
      }),
    }));

    return customers;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch filtered customers.');
  }
}

export type DashboardItem = {
  id: number;
  name: string;
  category: string;
  price: string;
};

export async function fetchFilteredItems(query: string): Promise<DashboardItem[]> {
  noStore();
  try {
    const data = await sql<DashboardItem>`
      SELECT id, name, category, price
      FROM items
      WHERE
        name ILIKE ${'%' + query + '%'} OR
        category ILIKE ${'%' + query + '%'}
      ORDER BY id DESC
    `;
    return data.rows;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch filtered items.');
  }
}

export type InvoicesTable = {
  id: string;
  customer_id: string;
  name: string;
  email: string;
  image_url: string;
  amount: number;
  date: string;
  status: string;
};

export async function fetchFilteredInvoices(query: string): Promise<InvoicesTable[]> {
  noStore();
  try {
    const data = await sql<InvoicesTable>`
      SELECT
        invoices.id,
        invoices.amount,
        invoices.date,
        invoices.status,
        customers.name,
        customers.email,
        customers.image_url
      FROM invoices
      JOIN customers ON invoices.customer_id = customers.id
      WHERE
        customers.name ILIKE ${'%' + query + '%'} OR
        customers.email ILIKE ${'%' + query + '%'} OR
        invoices.status ILIKE ${'%' + query + '%'}
      ORDER BY invoices.date DESC
    `;
    return data.rows;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch invoices.');
  }
}



