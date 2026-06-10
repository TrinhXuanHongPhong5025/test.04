const pool = require('../config/db');

class ProductRepository {
  async findAll() {
    const [rows] = await pool.query('SELECT * FROM products');
    return rows;
  }

  async findById(id) {
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
    return rows[0];
  }

  async search(query) {
    const searchTerm = `%${query}%`;
    const [rows] = await pool.query(
      'SELECT * FROM products WHERE name LIKE ? OR description LIKE ? OR colors LIKE ?',
      [searchTerm, searchTerm, searchTerm]
    );
    return rows;
  }
}

module.exports = new ProductRepository();
