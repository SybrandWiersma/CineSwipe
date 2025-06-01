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
