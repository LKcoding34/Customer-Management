import { Router } from 'express';

export default function customersRouter(db) {
  const router = Router();

  // Create customer
  router.post('/', async (req, res) => {
    try {
      const { first_name, last_name, phone, city, state, pincode } = req.body;
      if (!first_name || !last_name || !phone || !city || !state || !pincode) {
        return res.status(400).json({ error: 'All fields are required.' });
      }
      if (String(phone).length < 10 || String(phone).length > 15) {
        return res.status(400).json({ error: 'Phone number must be 10-15 digits.' });
      }
      const stmt = await db.run(
        `INSERT INTO customers (first_name, last_name, phone, city, state, pincode)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [first_name.trim(), last_name.trim(), String(phone).trim(), city.trim(), state.trim(), String(pincode).trim()]
      );
      const created = await db.get(`SELECT * FROM customers WHERE id = ?`, [stmt.lastID]);
      res.status(201).json({ message: 'Customer created successfully.', customer: created });
    } catch (err) {
      res.status(500).json({ error: 'Failed to create customer.' });
    }
  });

  // List customers + filters + pagination
  router.get('/', async (req, res) => {
    try {
      const { city, state, pincode, page = 1, limit = 10 } = req.query;
      const filters = [];
      const params = [];

      if (city) { filters.push('city = ?'); params.push(city); }
      if (state) { filters.push('state = ?'); params.push(state); }
      if (pincode) { filters.push('pincode = ?'); params.push(pincode); }

      const where = filters.length ? `WHERE ${filters.join(' AND ')}` : '';
      const off = (Number(page) - 1) * Number(limit);

      const totalRow = await db.get(`SELECT COUNT(*) as count FROM customers ${where}`, params);
      const items = await db.all(
        `SELECT * FROM customers ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
        [...params, Number(limit), off]
      );

      res.json({
        data: items,
        pagination: {
          total: totalRow.count,
          page: Number(page),
          limit: Number(limit),
          pages: Math.ceil(totalRow.count / Number(limit))
        }
      });
    } catch {
      res.status(500).json({ error: 'Failed to fetch customers.' });
    }
  });

  // Get customer by id
  router.get('/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const customer = await db.get(`SELECT * FROM customers WHERE id = ?`, [id]);
      if (!customer) return res.status(404).json({ error: 'Customer not found.' });

      const addresses = await db.all(`SELECT * FROM addresses WHERE customer_id = ? ORDER BY created_at DESC`, [id]);
      res.json({ customer, addresses });
    } catch {
      res.status(500).json({ error: 'Failed to fetch customer.' });
    }
  });

  // Update customer
  router.put('/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const { first_name, last_name, phone } = req.body;
      if (!first_name || !last_name || !phone) {
        return res.status(400).json({ error: 'First name, last name, phone are required.' });
      }
      if (String(phone).length < 10 || String(phone).length > 15) {
        return res.status(400).json({ error: 'Phone number must be 10-15 digits.' });
      }
      const existing = await db.get(`SELECT id FROM customers WHERE id = ?`, [id]);
      if (!existing) return res.status(404).json({ error: 'Customer not found.' });

      await db.run(
        `UPDATE customers SET first_name = ?, last_name = ?, phone = ? WHERE id = ?`,
        [first_name.trim(), last_name.trim(), String(phone).trim(), id]
      );
      const updated = await db.get(`SELECT * FROM customers WHERE id = ?`, [id]);
      res.json({ message: 'Customer updated successfully.', customer: updated });
    } catch {
      res.status(500).json({ error: 'Failed to update customer.' });
    }
  });

  // Delete customer
  router.delete('/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const existing = await db.get(`SELECT id FROM customers WHERE id = ?`, [id]);
      if (!existing) return res.status(404).json({ error: 'Customer not found.' });
      await db.run(`DELETE FROM customers WHERE id = ?`, [id]);
      res.json({ message: 'Customer deleted successfully.' });
    } catch {
      res.status(500).json({ error: 'Failed to delete customer.' });
    }
  });

  return router;
}