import { neon } from '@neondatabase/serverless';
import bcrypt from 'bcrypt';

export async function GET() {
  const connectionString =
    process.env.POSTGRES_URL ||
    process.env.DATABASE_URL;

  if (!connectionString) {
    return Response.json(
      { error: 'Database connection string missing in .env.local' },
      { status: 500 }
    );
  }

  const sql = neon(connectionString);

  try {
    // 1. Create Users Table
    await sql`
      CREATE TABLE IF NOT EXISTS users (
        id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password TEXT NOT NULL
      );
    `;

    // Hash the password
    const hashedPassword = await bcrypt.hash('123456', 10);

    // Insert user
    await sql`
      INSERT INTO users (name, email, password)
      VALUES ('Tahira Goraya', 'gorayatahiraamingoraya@gmail.com', ${hashedPassword})
      ON CONFLICT (email) DO NOTHING;
    `;

    // 2. Create Customers Table
    await sql`
      CREATE TABLE IF NOT EXISTS customers (
        id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        image_url VARCHAR(255) NOT NULL
      );
    `;

    // Seed Customers
    const customer1Id = '3958a943-7df5-4682-a9f4-2d4e8c183af1';
    const customer2Id = '3958a943-7df5-4682-a9f4-2d4e8c183af2';
    const customer3Id = '3958a943-7df5-4682-a9f4-2d4e8c183af3';
    const customer4Id = '3958a943-7df5-4682-a9f4-2d4e8c183af4';

    await sql`
      INSERT INTO customers (id, name, email, image_url)
      VALUES 
        (${customer1Id}, 'Tahira Goraya', 'gorayatahiraamingoraya@gmail.com', 'https://avatar.iran.liara.run/public/65'),
        (${customer2Id}, 'Amy Burns', 'amy@burns.com', 'https://avatar.iran.liara.run/public/66'),
        (${customer3Id}, 'Balazs Orban', 'balazs@nextjs.org', 'https://avatar.iran.liara.run/public/33'),
        (${customer4Id}, 'Delba de Oliveira', 'delba@oliveira.com', 'https://avatar.iran.liara.run/public/77')
      ON CONFLICT (email) DO NOTHING;
    `;

    // 3. Create Invoices Table
    await sql`
      CREATE TABLE IF NOT EXISTS invoices (
        id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
        customer_id UUID NOT NULL,
        amount INT NOT NULL,
        status VARCHAR(255) NOT NULL,
        date DATE NOT NULL
      );
    `;

    // Seed Invoices
    await sql`
      INSERT INTO invoices (customer_id, amount, status, date)
      VALUES 
        (${customer2Id}, 15795, 'paid', '2026-07-24'),
        (${customer3Id}, 20000, 'pending', '2026-07-22'),
        (${customer1Id}, 45000, 'paid', '2026-07-20'),
        (${customer4Id}, 8500, 'pending', '2026-07-19')
      ON CONFLICT DO NOTHING;
    `;

    // 4. Create Books Table
    await sql`
      CREATE TABLE IF NOT EXISTS books (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        author VARCHAR(255) NOT NULL,
        price VARCHAR(50) NOT NULL
      );
    `;

    await sql`
      INSERT INTO books (title, author, price)
      VALUES
        ('The Great Gatsby', 'F. Scott Fitzgerald', '$15'),
        ('To Kill a Mockingbird', 'Harper Lee', '$12'),
        ('1984', 'George Orwell', '$10')
      ON CONFLICT DO NOTHING;
    `;

    // 5. Create Generic Items Table
    await sql`
      CREATE TABLE IF NOT EXISTS items (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL UNIQUE,
        category VARCHAR(255) NOT NULL,
        price VARCHAR(50) NOT NULL
      );
    `;

    await sql`
      INSERT INTO items (name, category, price)
      VALUES
        ('Software Engineering Book', 'Books', '$45'),
        ('Wireless Ergonomic Mouse', 'Electronics', '$25'),
        ('React & Next.js Course', 'Education', '$15'),
        ('Mechanical Keyboard', 'Electronics', '$80'),
        ('Python Programming Guide', 'Books', '$30'),
        ('USB-C Cable Pack', 'Electronics', '$12')
      ON CONFLICT (name) DO NOTHING;
    `;

    return Response.json({
      message: 'Database seeded successfully with Users, Customers, Invoices, Books, and Items!',
    });
  } catch (error) {
    console.error('Seeding Error:', error);
    return Response.json({ error: (error as Error).message }, { status: 500 });
  }
}