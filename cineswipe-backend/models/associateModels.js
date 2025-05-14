module.exports = function associateModels(models) {
  // User <-> Group (many-to-many via in_group)
  models.User.belongsToMany(models.Group, {
    through: 'in_group',
    foreignKey: 'user_id'
  });
  models.Group.belongsToMany(models.User, {
    through: 'in_group',
    foreignKey: 'group_id'
  });

  // Group.owner_id -> User
  models.Group.belongsTo(models.User, {
    as: 'owner',
    foreignKey: 'owner_id'
  });
  models.User.hasMany(models.Group, {
    as: 'ownedGroups',
    foreignKey: 'owner_id'
  });

  // Movie <-> Genre
  models.Movie.belongsToMany(models.Genre, {
    through: 'movie_genre',
    foreignKey: 'imdb_id'
  });
  models.Genre.belongsToMany(models.Movie, {
    through: 'movie_genre',
    foreignKey: 'genre_id'
  });

  // Movie <-> Interest
  models.Movie.belongsToMany(models.Interest, {
    through: 'movie_interest',
    foreignKey: 'imdb_id'
  });
  models.Interest.belongsToMany(models.Movie, {
    through: 'movie_interest',
    foreignKey: 'interest_id'
  });

  // Movie <-> Language (with extra fields)
  models.Movie.belongsToMany(models.Language, {
    through: 'movie_language',
    foreignKey: 'imdb_id'
  });
  models.Language.belongsToMany(models.Movie, {
    through: 'movie_language',
    foreignKey: 'language_id'
  });

  // Movie <-> Platform
  models.Movie.belongsToMany(models.Platform, {
    through: 'movie_platform',
    foreignKey: 'imdb_id'
  });
  models.Platform.belongsToMany(models.Movie, {
    through: 'movie_platform',
    foreignKey: 'platform_id'
  });

  // Group <-> Genre filter
  models.Group.belongsToMany(models.Genre, {
    through: 'genre_filter',
    foreignKey: 'group_id'
  });
  models.Genre.belongsToMany(models.Group, {
    through: 'genre_filter',
    foreignKey: 'genre_id'
  });

  // Group <-> Platform filter
  models.Group.belongsToMany(models.Platform, {
    through: 'platform_filter',
    foreignKey: 'group_id'
  });
  models.Platform.belongsToMany(models.Group, {
    through: 'platform_filter',
    foreignKey: 'platform_id'
  });

  // Group <-> Interest filter
  models.Group.belongsToMany(models.Interest, {
    through: 'interest_filter',
    foreignKey: 'group_id'
  });
  models.Interest.belongsToMany(models.Group, {
    through: 'interest_filter',
    foreignKey: 'interest_id'
  });

  // Group <-> Language filter
  models.Group.belongsToMany(models.Language, {
    through: 'language_filter',
    foreignKey: 'group_id'
  });
  models.Language.belongsToMany(models.Group, {
    through: 'language_filter',
    foreignKey: 'language_id'
  });

  // Group has many MatchSessions
  models.Group.hasMany(models.MatchSession, {
    foreignKey: 'group_id'
  });
  models.MatchSession.belongsTo(models.Group, {
    foreignKey: 'group_id'
  });

  // Swipe belongs to User, Movie, and MatchSession
  models.Swipe.belongsTo(models.User, { foreignKey: 'user_id' });
  models.Swipe.belongsTo(models.Movie, { foreignKey: 'imdb_id' });
  models.Swipe.belongsTo(models.MatchSession, { foreignKey: 'match_session_id' });

  // Results belongs to Movie and MatchSession
  models.Results.belongsTo(models.Movie, { foreignKey: 'imdb_id' });
  models.Results.belongsTo(models.MatchSession, { foreignKey: 'match_session_id' });
};
