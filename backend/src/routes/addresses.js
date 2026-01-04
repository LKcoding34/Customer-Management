import { Router } from 'express';

export default function addressesRouter(db) {
  const router = Router();

  // Add address for a customer
  router.post('/customers/:id/addresses', async (req, res) => {
    try {
      const customer_id = Number(req.params.id);
      const { address_line, city, state, pincode } = req.body;
      if (!address_line || !city || !state || !pincode) {
        return res.status(400).json({ error: 'All address fields are required.' });
      }
      const existing = await db.get(`SELECT id FROM customers WHERE id = ?`, [customer_id]);
      if (!existing) return res.status(404).json({ error: 'Customer not found.' });

      const stmt = await db.run(
        `INSERT INTO addresses (customer_id, address_line, city, state, pincode)
         VALUES (?, ?, ?, ?, ?)`,
        [customer_id, address_line.trim(), city.trim(), state.trim(), String(pincode).trim()]
      );
      const created = await db.get(`SELECT * FROM addresses WHERE id = ?`, [stmt.lastID]);
      res.status(201).json({ message: 'Address added successfully.', address: created });
    } catch {
      res.status(500).json({ error: 'Failed to add address.' });
    }
  });

  // List addresses for a customer
  router.get('/customers/:id/addresses', async (req, res) => {
    try {
      const customer_id = Number(req.params.id);
      const addresses = await db.all(
        `SELECT * FROM addresses WHERE customer_id = ? ORDER BY created_at DESC`,
        [customer_id]
      );
      res.json({ data: addresses, count: addresses.length });
    } catch {
      res.status(500).json({ error: 'Failed to fetch addresses.' });
    }
  });

  // Update address
  router.put('/addresses/:addressId', async (req, res) => {
    try {
      const addressId = Number(req.params.addressId);
      const { address_line, city, state, pincode } = req.body;
      if (!address_line || !city || !state || !pincode) {
        return res.status(400).json({ error: 'All address fields are required.' });
      }
      const existing = await db.get(`SELECT * FROM addresses WHERE id = ?`, [addressId]);
      if (!existing) return res.status(404).json({ error: 'Address not found.' });

      await db.run(
        `UPDATE addresses
         SET address_line = ?, city = ?, state = ?, pincode = ?
         WHERE id = ?`,
        [address_line.trim(), city.trim(), state.trim(), String(pincode).trim(), addressId]
      );
      const updated = await db.get(`SELECT * FROM addresses WHERE id = ?`, [addressId]);
      res.json({ message: 'Address updated successfully.', address: updated });
    } catch {
      res.status(500).json({ error: 'Failed to update address.' });
    }
  });

  // Delete address
  router.delete('/addresses/:addressId', async (req, res) => {
    try {
      const addressId = Number(req.params.addressId);
      const existing = await db.get(`SELECT id FROM addresses WHERE id = ?`, [addressId]);
      if (!existing) return res.status(404).json({ error: 'Address not found.' });
      await db.run(`DELETE FROM addresses WHERE id = ?`, [addressId]);
      res.json({ message: 'Address deleted successfully.' });
    } catch {
      res.status(500).json({ error: 'Failed to delete address.' });
    }
  });

  return router;
}