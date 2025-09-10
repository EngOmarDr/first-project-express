var express = require('express');
var router = express.Router();
const { getConnection, closeConnection } = require('../config/database');

/* GET home page. */
router.get('/', function (req, res, next) {
  res.render('index', { title: 'Express' });
});


router.get('/api/test-connection', async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request().query('SELECT 1 as test');
    res.json({
      message: 'Connection successful',
      data: result.recordset
    });
  } catch (err) {
    res.status(500).json({
      error: 'Connection failed',
      details: err.message
    });
  }
});

router.get('/api/test/:id', async (req, res) => {

  try {
    const pool = await getConnection();
    const result = await pool.request().query('prcgetcust ' + req.params.id);
    res.status(200).json(result.recordset);
  } catch (err) {
    console.error('Query failed:', err);
    res.status(500).json({ error: 'Failed to execute query', details: err.message });
  }
});


module.exports = router;
