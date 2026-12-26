const router = require('express').Router();
const db = require('../config/db');

function validate(body = {}) {
  const name = String(body.name ?? '').trim();
  const gender = String(body.gender ?? '').trim();
  const department = String(body.department ?? '').trim();
  const age = Number(body.age);
  const salary = Number(body.salary);

  if (!name || name.length > 100) return { error: 'Name is required (max 100 characters)' };
  if (!Number.isInteger(age) || age < 18 || age > 100) return { error: 'Age must be a whole number from 18 to 100' };
  if (!['Male', 'Female', 'Other'].includes(gender)) return { error: 'Select a gender' };
  if (!department || department.length > 100) return { error: 'Department is required (max 100 characters)' };
  if (body.salary === '' || body.salary == null || !(salary >= 0 && salary <= 99999999.99))
    return { error: 'Salary must be between 0 and 99999999.99' };

  return { values: [name, age, gender, department, salary] };
}

router.post('/', async (req, res, next) => {
  try {
    const { error, values } = validate(req.body);
    if (error) return res.status(400).json({ message: error });
    const [result] = await db.execute(
      'INSERT INTO employees (name, age, gender, department, salary) VALUES (?, ?, ?, ?, ?)',
      values
    );
    res.status(201).json({ id: result.insertId, message: 'Employee added' });
  } catch (err) { next(err); }
});

router.get('/', async (req, res, next) => {
  try {
    const [rows] = await db.query('SELECT * FROM employees ORDER BY id');
    res.json(rows);
  } catch (err) { next(err); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { error, values } = validate(req.body);
    if (error) return res.status(400).json({ message: error });
    const [result] = await db.execute(
      'UPDATE employees SET name = ?, age = ?, gender = ?, department = ?, salary = ? WHERE id = ?',
      [...values, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ message: 'Employee not found' });
    res.json({ message: 'Employee updated' });
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const [result] = await db.execute('DELETE FROM employees WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Employee not found' });
    res.json({ message: 'Employee deleted' });
  } catch (err) { next(err); }
});

module.exports = router;
