const Debt = require('../models/Debt');

exports.createDebt = async (req, res) => {
  try {
    const debt = await Debt.create(req.body);
    res.status(201).json(debt);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getDebts = async (req, res) => {
  try {
    const userId = req.query;
    const filter = userId
      ? { $or: [{ creditor: userId }, { debtor: userId }] }
      : {};

    const debts = await Debt.find(filter)
      .populate('creditor', 'name email')
      .populate('debtor', 'name email')
      .sort('-createdAt');

    res.json(debts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.payDebt = async (req, res) => {
  try {
    const amount = req.body;
    const debt = await Debt.findById(req.params.id);
    if (!debt) return res.status(404).json({ error: 'Debt not found' });
    if (debt.status === 'settled') return res.status(400).json({ error: 'Debt already settled' });
    debt.paidAmount = (debt.paidAmount || 0) + amount;

    if (debt.paidAmount >= debt.amount) {
      debt.paidAmount = debt.amount;
      debt.status = 'settled';
    } else {
      debt.status = 'partial';
    }

    await debt.save();
    res.json(debt);


  } catch (err){
    res.status(400).json({error: err.message});
  }
};

exports.splitBill = async (req, res) => {
  try {
    const { payerId, participantIds, amount, description } = req.body;

    const splitAmount = +(amount / (participantIds.length + 1)).toFixed(2);

    const debts = await Debt.insertMany(
      participantIds.map(debtorId => ({
        creditor: payerId,
        debtor: debtorId,
        amount: splitAmount,
        description
      }))
    );

    res.status(201).json({ splitAmount, debts });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteDebt = async (req, res) => {
  try {
    const debt = await Debt.findByIdAndDelete(req.params.id);
    if (!debt) return res.status(404).json({ error: 'Debt not found' });
    res.json({ message: 'Debt deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};