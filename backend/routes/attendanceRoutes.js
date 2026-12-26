const router = require('express').Router();
const db = require('../config/db');

const STATUSES = ['Present', 'Absent', 'Leave'];

function isDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return false;
  const d = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(value);
}

// MySQL's unique key rejects a second record for the same employee and date
function handleError(err, res, next) {
  if (err.code === 'ER_DUP_ENTRY')
    return res.status(409).json({ message: 'Attendance is already marked for this employee on this date' });
  if (err.code === 'ER_NO_REFERENCED_ROW_2')
    return res.status(404).json({ message: 'Employee not found' });
  next(err);
}

router.post('/', async (req, res, next) => {
  const { employee_id, attendance_date, status } = req.body || {};
  if (!Number.isInteger(Number(employee_id)) || Number(employee_id) < 1)
    return res.status(400).json({ message: 'Select an employee' });
  if (!isDate(attendance_date)) return res.status(400).json({ message: 'Select a valid date' });
  if (!STATUSES.includes(status)) return res.status(400).json({ message: 'Status must be Present, Absent or Leave' });

  try {
    const [result] = await db.execute(
      'INSERT INTO attendance (employee_id, attendance_date, status) VALUES (?, ?, ?)',
      [Number(employee_id), attendance_date, status]
    );
    res.status(201).json({ id: result.insertId, message: 'Attendance marked' });
  } catch (err) { handleError(err, res, next); }
});

// Optional filter: /api/attendance?date=2026-12-26
router.get('/', async (req, res, next) => {
  const { date } = req.query;
  if (date && !isDate(date)) return res.status(400).json({ message: 'Invalid date' });
  try {
    const [rows] = await db.execute(
      `SELECT a.id, a.employee_id, e.name AS employee_name, a.attendance_date, a.status
       FROM attendance a
       JOIN employees e ON e.id = a.employee_id
       ${date ? 'WHERE a.attendance_date = ?' : ''}
       ORDER BY a.attendance_date DESC, e.name`,
      date ? [date] : []
    );
    res.json(rows);
  } catch (err) { next(err); }
});

router.put('/:id', async (req, res, next) => {
  const { attendance_date, status } = req.body || {};
  if (!isDate(attendance_date)) return res.status(400).json({ message: 'Select a valid date' });
  if (!STATUSES.includes(status)) return res.status(400).json({ message: 'Status must be Present, Absent or Leave' });

  try {
    const [result] = await db.execute(
      'UPDATE attendance SET attendance_date = ?, status = ? WHERE id = ?',
      [attendance_date, status, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ message: 'Record not found' });
    res.json({ message: 'Attendance updated' });
  } catch (err) { handleError(err, res, next); }
});

module.exports = router;
