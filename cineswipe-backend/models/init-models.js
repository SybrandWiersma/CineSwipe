var DataTypes = require("sequelize").DataTypes;
var _AppSettings = require("./AppSettings");
var _Genre = require("./Genre");
var _Group = require("./Group");
var _Interest = require("./Interest");
var _Language = require("./Language");
var _MatchSession = require("./MatchSession");
var _Movie = require("./Movie");
var _Platform = require("./Platform");
var _Results = require("./Results");
var _Swipe = require("./Swipe");
var _User = require("./User");
var _genre_filter = require("./genre_filter");
var _in_group = require("./in_group");
var _interest_filter = require("./interest_filter");
var _language_filter = require("./language_filter");
var _movie_genre = require("./movie_genre");
var _movie_interest = require("./movie_interest");
var _movie_language = require("./movie_language");
var _movie_platform = require("./movie_platform");
var _platform_filter = require("./platform_filter");

function initModels(sequelize) {
  var AppSettings = _AppSettings(sequelize, DataTypes);
  var Genre = _Genre(sequelize, DataTypes);
  var Group = _Group(sequelize, DataTypes);
  var Interest = _Interest(sequelize, DataTypes);
  var Language = _Language(sequelize, DataTypes);
  var MatchSession = _MatchSession(sequelize, DataTypes);
  var Movie = _Movie(sequelize, DataTypes);
  var Platform = _Platform(sequelize, DataTypes);
  var Results = _Results(sequelize, DataTypes);
  var Swipe = _Swipe(sequelize, DataTypes);
  var User = _User(sequelize, DataTypes);
  var genre_filter = _genre_filter(sequelize, DataTypes);
  var in_group = _in_group(sequelize, DataTypes);
  var interest_filter = _interest_filter(sequelize, DataTypes);
  var language_filter = _language_filter(sequelize, DataTypes);
  var movie_genre = _movie_genre(sequelize, DataTypes);
  var movie_interest = _movie_interest(sequelize, DataTypes);
  var movie_language = _movie_language(sequelize, DataTypes);
  var movie_platform = _movie_platform(sequelize, DataTypes);
  var platform_filter = _platform_filter(sequelize, DataTypes);

  Genre.belongsToMany(Group, { as: 'group_id_Groups', through: genre_filter, foreignKey: "genre_id", otherKey: "group_id" });
  Genre.belongsToMany(Movie, { as: 'imdb_id_Movie_movie_genres', through: movie_genre, foreignKey: "genre_id", otherKey: "imdb_id" });
  Group.belongsToMany(Genre, { as: 'genre_id_Genres', through: genre_filter, foreignKey: "group_id", otherKey: "genre_id" });
  Group.belongsToMany(Interest, { as: 'interest_id_Interests', through: interest_filter, foreignKey: "group_id", otherKey: "interest_id" });
  Group.belongsToMany(Language, { as: 'language_id_Languages', through: language_filter, foreignKey: "group_id", otherKey: "language_id" });
  Group.belongsToMany(Platform, { as: 'platform_id_Platform_platform_filters', through: platform_filter, foreignKey: "group_id", otherKey: "platform_id" });
  Group.belongsToMany(User, { as: 'user_id_Users', through: in_group, foreignKey: "group_id", otherKey: "user_id" });
  Interest.belongsToMany(Group, { as: 'group_id_Group_interest_filters', through: interest_filter, foreignKey: "interest_id", otherKey: "group_id" });
  Interest.belongsToMany(Movie, { as: 'imdb_id_Movie_movie_interests', through: movie_interest, foreignKey: "interest_id", otherKey: "imdb_id" });
  Language.belongsToMany(Group, { as: 'group_id_Group_language_filters', through: language_filter, foreignKey: "language_id", otherKey: "group_id" });
  Language.belongsToMany(Movie, { as: 'imdb_id_Movie_movie_languages', through: movie_language, foreignKey: "language_id", otherKey: "imdb_id" });
  MatchSession.belongsToMany(Movie, { as: 'imdb_id_Movies', through: Results, foreignKey: "match_session_id", otherKey: "imdb_id" });
  Movie.belongsToMany(Genre, { as: 'genre_id_Genre_movie_genres', through: movie_genre, foreignKey: "imdb_id", otherKey: "genre_id" });
  Movie.belongsToMany(Interest, { as: 'interest_id_Interest_movie_interests', through: movie_interest, foreignKey: "imdb_id", otherKey: "interest_id" });
  Movie.belongsToMany(Language, { as: 'language_id_Language_movie_languages', through: movie_language, foreignKey: "imdb_id", otherKey: "language_id" });
  Movie.belongsToMany(MatchSession, { as: 'match_session_id_MatchSessions', through: Results, foreignKey: "imdb_id", otherKey: "match_session_id" });
  Movie.belongsToMany(Platform, { as: 'platform_id_Platforms', through: movie_platform, foreignKey: "imdb_id", otherKey: "platform_id" });
  Platform.belongsToMany(Group, { as: 'group_id_Group_platform_filters', through: platform_filter, foreignKey: "platform_id", otherKey: "group_id" });
  Platform.belongsToMany(Movie, { as: 'imdb_id_Movie_movie_platforms', through: movie_platform, foreignKey: "platform_id", otherKey: "imdb_id" });
  User.belongsToMany(Group, { as: 'group_id_Group_in_groups', through: in_group, foreignKey: "user_id", otherKey: "group_id" });
  genre_filter.belongsTo(Genre, { as: "genre", foreignKey: "genre_id"});
  Genre.hasMany(genre_filter, { as: "genre_filters", foreignKey: "genre_id"});
  movie_genre.belongsTo(Genre, { as: "genre", foreignKey: "genre_id"});
  Genre.hasMany(movie_genre, { as: "movie_genres", foreignKey: "genre_id"});
  MatchSession.belongsTo(Group, { as: "group", foreignKey: "group_id"});
  Group.hasMany(MatchSession, { as: "MatchSessions", foreignKey: "group_id"});
  genre_filter.belongsTo(Group, { as: "group", foreignKey: "group_id"});
  Group.hasMany(genre_filter, { as: "genre_filters", foreignKey: "group_id"});
  in_group.belongsTo(Group, { as: "group", foreignKey: "group_id"});
  Group.hasMany(in_group, { as: "in_groups", foreignKey: "group_id"});
  interest_filter.belongsTo(Group, { as: "group", foreignKey: "group_id"});
  Group.hasMany(interest_filter, { as: "interest_filters", foreignKey: "group_id"});
  language_filter.belongsTo(Group, { as: "group", foreignKey: "group_id"});
  Group.hasMany(language_filter, { as: "language_filters", foreignKey: "group_id"});
  platform_filter.belongsTo(Group, { as: "group", foreignKey: "group_id"});
  Group.hasMany(platform_filter, { as: "platform_filters", foreignKey: "group_id"});
  interest_filter.belongsTo(Interest, { as: "interest", foreignKey: "interest_id"});
  Interest.hasMany(interest_filter, { as: "interest_filters", foreignKey: "interest_id"});
  movie_interest.belongsTo(Interest, { as: "interest", foreignKey: "interest_id"});
  Interest.hasMany(movie_interest, { as: "movie_interests", foreignKey: "interest_id"});
  language_filter.belongsTo(Language, { as: "language", foreignKey: "language_id"});
  Language.hasMany(language_filter, { as: "language_filters", foreignKey: "language_id"});
  movie_language.belongsTo(Language, { as: "language", foreignKey: "language_id"});
  Language.hasMany(movie_language, { as: "movie_languages", foreignKey: "language_id"});
  Results.belongsTo(MatchSession, { as: "match_session", foreignKey: "match_session_id"});
  MatchSession.hasMany(Results, { as: "Results", foreignKey: "match_session_id"});
  Swipe.belongsTo(MatchSession, { as: "match_session", foreignKey: "match_session_id"});
  MatchSession.hasMany(Swipe, { as: "Swipes", foreignKey: "match_session_id"});
  Results.belongsTo(Movie, { as: "imdb", foreignKey: "imdb_id"});
  Movie.hasMany(Results, { as: "Results", foreignKey: "imdb_id"});
  Swipe.belongsTo(Movie, { as: "imdb", foreignKey: "imdb_id"});
  Movie.hasMany(Swipe, { as: "Swipes", foreignKey: "imdb_id"});
  movie_genre.belongsTo(Movie, { as: "imdb", foreignKey: "imdb_id"});
  Movie.hasMany(movie_genre, { as: "movie_genres", foreignKey: "imdb_id"});
  movie_interest.belongsTo(Movie, { as: "imdb", foreignKey: "imdb_id"});
  Movie.hasMany(movie_interest, { as: "movie_interests", foreignKey: "imdb_id"});
  movie_language.belongsTo(Movie, { as: "imdb", foreignKey: "imdb_id"});
  Movie.hasMany(movie_language, { as: "movie_languages", foreignKey: "imdb_id"});
  movie_platform.belongsTo(Movie, { as: "imdb", foreignKey: "imdb_id"});
  Movie.hasMany(movie_platform, { as: "movie_platforms", foreignKey: "imdb_id"});
  movie_platform.belongsTo(Platform, { as: "platform", foreignKey: "platform_id"});
  Platform.hasMany(movie_platform, { as: "movie_platforms", foreignKey: "platform_id"});
  platform_filter.belongsTo(Platform, { as: "platform", foreignKey: "platform_id"});
  Platform.hasMany(platform_filter, { as: "platform_filters", foreignKey: "platform_id"});
  Group.belongsTo(User, { as: "owner", foreignKey: "owner_id"});
  User.hasMany(Group, { as: "Groups", foreignKey: "owner_id"});
  Swipe.belongsTo(User, { as: "user", foreignKey: "user_id"});
  User.hasMany(Swipe, { as: "Swipes", foreignKey: "user_id"});
  in_group.belongsTo(User, { as: "user", foreignKey: "user_id"});
  User.hasMany(in_group, { as: "in_groups", foreignKey: "user_id"});

  return {
    AppSettings,
    Genre,
    Group,
    Interest,
    Language,
    MatchSession,
    Movie,
    Platform,
    Results,
    Swipe,
    User,
    genre_filter,
    in_group,
    interest_filter,
    language_filter,
    movie_genre,
    movie_interest,
    movie_language,
    movie_platform,
    platform_filter,
  };
}
module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;
