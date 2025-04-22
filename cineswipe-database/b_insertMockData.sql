-- Insert into users
INSERT INTO users (user_id, user_name, user_email, user_password, user_salt) VALUES
(1, 'JohnDoe', 'john.doe@example.com', 'hashed_password_1', 'salt1'),
(2, 'JaneSmith', 'jane.smith@example.com', 'hashed_password_2', 'salt2'),
(3, 'MikeJohnson', 'mike.johnson@example.com', 'hashed_password_3', 'salt3'),
(4, 'SarahWilliams', 'sarah.williams@example.com', 'hashed_password_4', 'salt4'),
(5, 'DavidBrown', 'david.brown@example.com', 'hashed_password_5', 'salt5');

-- Insert into groups
INSERT INTO groups (group_id, group_name, group_code, group_size, group_filter_minRating, group_filter_startDate, group_filter_endDate, group_filter_maxSwipeCount, group_filter_minRuntimeMin, group_filter_maxRuntimeMin, group_filter_minAgeRating, group_filter_isMovie) VALUES
(1, 'Movie Night Crew', 'MOVIE123', 4, '7.0', '1990-01-01', '2023-12-31', 50, 90, 180, 12, 1),
(2, 'Film Buffs', 'FILM456', 3, '8.0', '2000-01-01', '2023-12-31', 30, 120, 210, 16, 1),
(3, 'Weekend Watchers', 'WEEK789', 2, '6.5', '1980-01-01', '2023-12-31', 20, 60, 150, 12, 1);

-- Insert into group_members
INSERT INTO group_members (user_id, group_id, is_group_owner) VALUES
(1, 1, 1),
(2, 1, 0),
(3, 1, 0),
(4, 1, 0),
(2, 2, 1),
(3, 2, 0),
(5, 2, 0),
(4, 3, 1),
(5, 3, 0);

-- Insert into actor
INSERT INTO actor (imdb_actor_id, actor_name) VALUES
(1, 'Tom Hanks'),
(2, 'Meryl Streep'),
(3, 'Leonardo DiCaprio'),
(4, 'Jennifer Lawrence'),
(5, 'Denzel Washington'),
(6, 'Emma Stone'),
(7, 'Robert De Niro'),
(8, 'Cate Blanchett'),
(9, 'Brad Pitt'),
(10, 'Viola Davis');

-- Insert into director
INSERT INTO director (imdb_director_id, director_name) VALUES
(1, 'Steven Spielberg'),
(2, 'Christopher Nolan'),
(3, 'Quentin Tarantino'),
(4, 'Greta Gerwig'),
(5, 'Martin Scorsese'),
(6, 'Ava DuVernay'),
(7, 'James Cameron'),
(8, 'Sofia Coppola'),
(9, 'Wes Anderson'),
(10, 'Kathryn Bigelow');

-- Insert into genres
INSERT INTO genres (genre_id, genre_name) VALUES
(1, 'Action'),
(2, 'Comedy'),
(3, 'Drama'),
(4, 'Sci-Fi'),
(5, 'Horror'),
(6, 'Romance'),
(7, 'Thriller'),
(8, 'Adventure'),
(9, 'Fantasy'),
(10, 'Documentary');

-- Insert into platforms
INSERT INTO platforms (platform_id, platform_name) VALUES
(1, 'Netflix'),
(2, 'Amazon Prime'),
(3, 'Disney+'),
(4, 'HBO Max'),
(5, 'Hulu'),
(6, 'Apple TV+'),
(7, 'Paramount+'),
(8, 'Peacock'),
(9, 'Tubi'),
(10, 'Criterion Channel');

-- Insert into language
INSERT INTO language (language_id, language_name) VALUES
('en', 'English'),
('es', 'Spanish'),
('fr', 'French'),
('de', 'German'),
('it', 'Italian'),
('ja', 'Japanese'),
('ko', 'Korean'),
('zh', 'Chinese'),
('ru', 'Russian'),
('hi', 'Hindi');

-- Insert into title
INSERT INTO title (imdb_id, title_name, title_averageRating, title_runtimeMin, title_ageRating, title_releaseYear, title_trailerUrl) VALUES
(1, 'The Shawshank Redemption', 9.3, 142, 16, '1994', 'https://youtu.be/6hB3S9bIaco'),
(2, 'The Godfather', 9.2, 175, 18, '1972', 'https://youtu.be/sY1S34973zA'),
(3, 'Pulp Fiction', 8.9, 154, 18, '1994', 'https://youtu.be/s7EdQ4FqbhY'),
(4, 'The Dark Knight', 9.0, 152, 13, '2008', 'https://youtu.be/EXeTwQWrcwY'),
(5, 'Forrest Gump', 8.8, 142, 13, '1994', 'https://youtu.be/bLvqoHBptjg'),
(6, 'Inception', 8.8, 148, 13, '2010', 'https://youtu.be/YoHD9XEInc0'),
(7, 'The Matrix', 8.7, 136, 16, '1999', 'https://youtu.be/vKQi3bBA1y8'),
(8, 'Parasite', 8.6, 132, 16, '2019', 'https://youtu.be/5xH0HfJHsaY'),
(9, 'Joker', 8.4, 122, 18, '2019', 'https://youtu.be/zAGVQLHvwOY'),
(10, 'The Social Network', 7.7, 120, 13, '2010', 'https://youtu.be/lB95KLmpLR4');

-- Insert into actor_plays_in_movie
INSERT INTO actor_plays_in_movie (imdb_id, imdb_actor_id) VALUES
(1, 1),
(2, 7),
(3, 9),
(4, 3),
(5, 1),
(6, 3),
(7, 5),
(8, 4),
(9, 3),
(10, 6);

-- Insert into directed_movie
INSERT INTO directed_movie (imdb_id, imdb_director_id) VALUES
(1, 5),
(2, 5),
(3, 3),
(4, 2),
(5, 1),
(6, 2),
(7, 2),
(8, 10),
(9, 5),
(10, 4);

-- Insert into movies_is_genre
INSERT INTO movies_is_genre (genre_id, imdb_id) VALUES
(3, 1),
(3, 2),
(7, 3),
(1, 4),
(3, 5),
(4, 6),
(1, 7),
(3, 8),
(3, 9),
(3, 10);

-- Insert into movie_is_on_platform
INSERT INTO movie_is_on_platform (platform_id, imdb_id) VALUES
(4, 1),
(2, 2),
(1, 3),
(4, 4),
(5, 5),
(1, 6),
(4, 7),
(3, 8),
(4, 9),
(1, 10);

-- Insert into tiitle_languages
INSERT INTO tiitle_languages (language_id, imdb_id, language_isSubtitle, language_isDub) VALUES
('en', 1, 1, 0),
('en', 2, 1, 0),
('en', 3, 1, 0),
('en', 4, 1, 0),
('en', 5, 1, 0),
('en', 6, 1, 0),
('en', 7, 1, 0),
('ko', 8, 1, 0),
('en', 8, 1, 1),
('en', 9, 1, 0),
('en', 10, 1, 0);

-- Insert into actor_filter
INSERT INTO actor_filter (imdb_actor_id, group_id) VALUES
(1, 1),
(3, 1),
(6, 2),
(9, 2);

-- Insert into director_filter
INSERT INTO director_filter (imdb_director_id, group_id) VALUES
(2, 1),
(3, 1),
(4, 2),
(5, 2);

-- Insert into genre_filter
INSERT INTO genre_filter (genre_id, group_id) VALUES
(1, 1),
(3, 1),
(4, 2),
(7, 2);

-- Insert into platform_filter
INSERT INTO platform_filter (platform_id, group_id) VALUES
(1, 1),
(4, 1),
(2, 2),
(3, 2);

-- Insert into language_filter
INSERT INTO language_filter (language_id, group_id, language_filter_isSub) VALUES
('en', 1, 1),
('es', 1, 1),
('en', 2, 1),
('fr', 2, 0);

-- Insert into swipe_history
INSERT INTO swipe_history (user_id, group_id, imdb_id, swipe_liked_movie, swipe_session_id) VALUES
(1, 1, 1, 1, 1),
(2, 1, 1, 1, 1),
(3, 1, 1, 0, 1),
(4, 1, 1, 1, 1),
(1, 1, 2, 1, 1),
(2, 1, 2, 0, 1),
(3, 1, 2, 1, 1),
(4, 1, 2, 1, 1),
(2, 2, 6, 1, 2),
(3, 2, 6, 1, 2),
(5, 2, 6, 1, 2),
(4, 3, 8, 1, 3),
(5, 3, 8, 1, 3);

-- Insert into match_results
INSERT INTO match_results (group_id, imdb_id, swipe_session_id, match_rank) VALUES
(1, 1, '1', '1'),
(2, 6, '2', '1'),
(3, 8, '3', '1');

-- Insert into rating
INSERT INTO rating (Attribute33) VALUES
('PG'),
('PG-13'),
('R'),
('G'),
('NC-17');

-- Insert into group_settings
INSERT INTO group_settings (group_id, group_settings_id, Attribute31) VALUES
(1, 'SETTING1', 'VALUE1'),
(1, 'SETTING2', 'VALUE2'),
(2, 'SETTING1', 'VALUE1'),
(3, 'SETTING1', 'VALUE1');