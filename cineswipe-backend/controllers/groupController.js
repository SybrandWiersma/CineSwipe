const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware.js');
const groupService = require('../services/groupService.js');

const router = express.Router();

router.get('/', (req, res) => {
  res.send('Hello from group controller!');
});

router.get('/my-groups', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const groups = await groupService.getGroupsForUser(userId);
    res.json(groups);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Kon groepen niet ophalen' });
  }
});

module.exports = router;
