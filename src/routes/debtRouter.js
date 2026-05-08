const router = require('express').Router();
const {
  createDebt,
  getDebts,
  payDebt,
  deleteDebt,
  splitBill
} = require('../controllers/debtController.js');

router.post('/', createDebt);
router.get('/', getDebts);
router.patch('/:id/pay', payDebt);
router.delete('/:id', deleteDebt);
router.post('/split', splitBill);

module.exports = router;