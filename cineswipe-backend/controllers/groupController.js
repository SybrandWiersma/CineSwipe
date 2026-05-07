const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware.js');
const verifiedMiddleware = require('../middlewares/verifiedMiddleware.js');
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
    res.status(500).json({ error: 'Groups fetch failed' });
  }
});

router.get('/:joinCode/members', authMiddleware, verifiedMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const { joinCode } = req.params;

    const result = await groupService.getGroupMembers(joinCode, userId);
    res.json(result);
  } catch (err) {
    const status = err.message === 'Access denied' ? 403 : 400;
    res.status(status).json({ error: err.message });
  }
});

router.post('/create', authMiddleware, verifiedMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, maxUsers } = await req.body;
    const group = await groupService.createGroup(userId, name, maxUsers);
    res.status(201).json({
      group_id: group.group_id,
      join_code: group.join_code,
      message: 'Group created successfully'
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/join', authMiddleware, verifiedMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const { joinCode } = req.body;

    if (!joinCode || joinCode.length < 6) {
      return res.status(400).json({ error: 'Group code is invalid' });
    }

    const group = await groupService.joinGroup(joinCode, userId);
    res.status(200).json(group, { message: 'Group joined successfully' });

  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
});



module.exports = router;
