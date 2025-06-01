const { Group, in_group } = require('../models');

exports.getGroupsForUser = async (userId) => {
  const groupMemberships = await in_group.findAll({ where: { user_id: userId } });
  const groupIds = groupMemberships.map(g => g.group_id);

  const groups = await Group.findAll({
    where: { group_id: groupIds }
  });

  const enriched = await Promise.all(groups.map(async group => {
    const current_members = await in_group.count({ where: { group_id: group.group_id } });
    return {
      group_id: group.group_id,
      name: group.name,
      join_code: group.join_code,
      max_users: group.max_users,
      current_members
    };
  }));

  return enriched;
};

exports.createGroup = async (userId, name, max_users) => {
  if (!name || !max_users) throw new Error('Name and max_users are required');

  let join_code, exists;
  do {
    join_code = Math.random().toString(10).substring(2, 8).toUpperCase();
    exists = await Group.findOne({ where: { join_code } });
  } while (exists);

  const group = await Group.create({ name, join_code, max_users, owner_id: userId });

  await in_group.create({ user_id: userId, group_id: group.group_id });
  return group;
};

exports.joinGroup = async (joinCode, userId) => {
  const group = await Group.findOne({ where: { join_code: joinCode } });
  if (!group) throw new Error('Group not found');

  const alreadyInGroup = await in_group.findOne({
    where: {
      group_id: group.group_id,
      user_id: userId,
    },
  });
  console.log(alreadyInGroup);
  if (alreadyInGroup) throw new Error('User already in group');

  const memberCount = await in_group.count({where: { group_id: group.group_id }});
  if (memberCount >= group.max_users) throw new Error('Group is full');

  await in_group.create({group_id: group.group_id, user_id: userId });

  return group;
};


