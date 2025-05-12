CREATE TABLE actor (
 imdb_actor_id INT NOT NULL,
 actor_name VARCHAR(255)
);

ALTER TABLE actor ADD CONSTRAINT PK_actor PRIMARY KEY (imdb_actor_id);


CREATE TABLE director (
 imdb_director_id INT NOT NULL,
 director_name VARCHAR(255)
);

ALTER TABLE director ADD CONSTRAINT PK_director PRIMARY KEY (imdb_director_id);


CREATE TABLE genres (
 genre_id INT NOT NULL,
 genre_name VARCHAR(255)
);

ALTER TABLE genres ADD CONSTRAINT PK_genres PRIMARY KEY (genre_id);


CREATE TABLE groups (
 group_id INT NOT NULL,
 group_name VARCHAR(255),
 group_minJoinAge INT,
 group_code VARCHAR(255),
 group_size INT,
 group_filter_minRating VARCHAR(255),
 group_filter_startDate VARCHAR(255),
 group_filter_endDate VARCHAR(255),
 group_filter_maxSwipeCount INT,
 group_filter_minRuntimeMin INT,
 group_filter_maxRuntimeMin INT,
 group_filter_minAgeRating INT,
 group_filter_isMovie BIT(1)
);

ALTER TABLE groups ADD CONSTRAINT PK_groups PRIMARY KEY (group_id);


CREATE TABLE language (
 language_id VARCHAR(255) NOT NULL,
 language_name CHAR(10)
);

ALTER TABLE language ADD CONSTRAINT PK_language PRIMARY KEY (language_id);


CREATE TABLE language_filter (
 language_id VARCHAR(255) NOT NULL,
 group_id INT NOT NULL,
 language_filter_isSub BIT(1)
);

ALTER TABLE language_filter ADD CONSTRAINT PK_language_filter PRIMARY KEY (language_id,group_id);


CREATE TABLE platforms (
 platform_id INT NOT NULL,
 platform_name VARCHAR(255)
);

ALTER TABLE platforms ADD CONSTRAINT PK_platforms PRIMARY KEY (platform_id);


CREATE TABLE rating (
 Attribute33 CHAR(10) NOT NULL
);

ALTER TABLE rating ADD CONSTRAINT PK_rating PRIMARY KEY (Attribute33);


CREATE TABLE title (
 imdb_id VARCHAR(16) NOT NULL,
 title_name VARCHAR(255),
 title_averageRating DOUBLE PRECISION,
 title_runtimeMin INT,
 title_ageRating VARCHAR(16),
 title_releaseDate DATE,
 title_trailerUrl VARCHAR(255),
 title_imageUrl VARCHAR(255),
 title_discription VARCHAR(512)
);

ALTER TABLE title ADD CONSTRAINT PK_title PRIMARY KEY (imdb_id);


CREATE TABLE title_languages (
 language_id VARCHAR(255) NOT NULL,
 imdb_id VARCHAR(16) NOT NULL,
 language_isSubtitle BIT(1),
 language_isDub BIT(1)
);

ALTER TABLE title_languages ADD CONSTRAINT PK_title_languages PRIMARY KEY (language_id,imdb_id);


CREATE TABLE users (
 user_id INT NOT NULL,
 user_name VARCHAR(255),
 user_email VARCHAR(255),
 user_birthDate DATE,
 user_password VARCHAR(255),
 user_salt VARCHAR(255)
);

ALTER TABLE users ADD CONSTRAINT PK_users PRIMARY KEY (user_id);


CREATE TABLE actor_filter (
 imdb_actor_id INT NOT NULL,
 group_id INT NOT NULL
);

ALTER TABLE actor_filter ADD CONSTRAINT PK_actor_filter PRIMARY KEY (imdb_actor_id,group_id);


CREATE TABLE actor_plays_in_movie (
 imdb_id VARCHAR(16) NOT NULL,
 imdb_actor_id INT NOT NULL
);

ALTER TABLE actor_plays_in_movie ADD CONSTRAINT PK_actor_plays_in_movie PRIMARY KEY (imdb_id,imdb_actor_id);


CREATE TABLE directed_movie (
 imdb_id VARCHAR(16) NOT NULL,
 imdb_director_id INT NOT NULL
);

ALTER TABLE directed_movie ADD CONSTRAINT PK_directed_movie PRIMARY KEY (imdb_id,imdb_director_id);


CREATE TABLE director_filter (
 imdb_director_id INT NOT NULL,
 group_id INT NOT NULL
);

ALTER TABLE director_filter ADD CONSTRAINT PK_director_filter PRIMARY KEY (imdb_director_id,group_id);


CREATE TABLE genre_filter (
 genre_id INT NOT NULL,
 group_id INT NOT NULL
);

ALTER TABLE genre_filter ADD CONSTRAINT PK_genre_filter PRIMARY KEY (genre_id,group_id);


CREATE TABLE group_members (
 user_id INT NOT NULL,
 group_id INT NOT NULL,
 is_group_owner BIT(1)
);

ALTER TABLE group_members ADD CONSTRAINT PK_group_members PRIMARY KEY (user_id,group_id);


CREATE TABLE group_settings (
 group_id INT NOT NULL,
 group_settings_id CHAR(10) NOT NULL,
 Attribute31 CHAR(10)
);

ALTER TABLE group_settings ADD CONSTRAINT PK_group_settings PRIMARY KEY (group_id,group_settings_id);


CREATE TABLE match_results (
 group_id INT NOT NULL,
 imdb_id VARCHAR(16) NOT NULL,
 swipe_session_id CHAR(10),
 match_rank CHAR(10)
);

ALTER TABLE match_results ADD CONSTRAINT PK_match_results PRIMARY KEY (group_id,imdb_id);


CREATE TABLE movie_is_on_platform (
 platform_id INT NOT NULL,
 imdb_id VARCHAR(16) NOT NULL
);

ALTER TABLE movie_is_on_platform ADD CONSTRAINT PK_movie_is_on_platform PRIMARY KEY (platform_id,imdb_id);


CREATE TABLE movies_is_genre (
 genre_id INT NOT NULL,
 imdb_id VARCHAR(16) NOT NULL
);

ALTER TABLE movies_is_genre ADD CONSTRAINT PK_movies_is_genre PRIMARY KEY (genre_id,imdb_id);


CREATE TABLE platform_filter (
 platform_id INT NOT NULL,
 group_id INT NOT NULL
);

ALTER TABLE platform_filter ADD CONSTRAINT PK_platform_filter PRIMARY KEY (platform_id,group_id);


CREATE TABLE swipe_history (
 user_id INT NOT NULL,
 group_id INT NOT NULL,
 imdb_id VARCHAR(16) NOT NULL,
 swipe_liked_movie BIT(10),
 swipe_session_id INT
);

ALTER TABLE swipe_history ADD CONSTRAINT PK_swipe_history PRIMARY KEY (user_id,group_id,imdb_id);


ALTER TABLE language_filter ADD CONSTRAINT FK_language_filter_0 FOREIGN KEY (language_id) REFERENCES language (language_id);
ALTER TABLE language_filter ADD CONSTRAINT FK_language_filter_1 FOREIGN KEY (group_id) REFERENCES groups (group_id);


ALTER TABLE title_languages ADD CONSTRAINT FK_title_languages_0 FOREIGN KEY (language_id) REFERENCES language (language_id);
ALTER TABLE title_languages ADD CONSTRAINT FK_title_languages_1 FOREIGN KEY (imdb_id) REFERENCES title (imdb_id);


ALTER TABLE actor_filter ADD CONSTRAINT FK_actor_filter_0 FOREIGN KEY (imdb_actor_id) REFERENCES actor (imdb_actor_id);
ALTER TABLE actor_filter ADD CONSTRAINT FK_actor_filter_1 FOREIGN KEY (group_id) REFERENCES groups (group_id);


ALTER TABLE actor_plays_in_movie ADD CONSTRAINT FK_actor_plays_in_movie_0 FOREIGN KEY (imdb_id) REFERENCES title (imdb_id);
ALTER TABLE actor_plays_in_movie ADD CONSTRAINT FK_actor_plays_in_movie_1 FOREIGN KEY (imdb_actor_id) REFERENCES actor (imdb_actor_id);


ALTER TABLE directed_movie ADD CONSTRAINT FK_directed_movie_0 FOREIGN KEY (imdb_id) REFERENCES title (imdb_id);
ALTER TABLE directed_movie ADD CONSTRAINT FK_directed_movie_1 FOREIGN KEY (imdb_director_id) REFERENCES director (imdb_director_id);


ALTER TABLE director_filter ADD CONSTRAINT FK_director_filter_0 FOREIGN KEY (imdb_director_id) REFERENCES director (imdb_director_id);
ALTER TABLE director_filter ADD CONSTRAINT FK_director_filter_1 FOREIGN KEY (group_id) REFERENCES groups (group_id);


ALTER TABLE genre_filter ADD CONSTRAINT FK_genre_filter_0 FOREIGN KEY (genre_id) REFERENCES genres (genre_id);
ALTER TABLE genre_filter ADD CONSTRAINT FK_genre_filter_1 FOREIGN KEY (group_id) REFERENCES groups (group_id);


ALTER TABLE group_members ADD CONSTRAINT FK_group_members_0 FOREIGN KEY (user_id) REFERENCES users (user_id);
ALTER TABLE group_members ADD CONSTRAINT FK_group_members_1 FOREIGN KEY (group_id) REFERENCES groups (group_id);


ALTER TABLE group_settings ADD CONSTRAINT FK_group_settings_0 FOREIGN KEY (group_id) REFERENCES groups (group_id);


ALTER TABLE match_results ADD CONSTRAINT FK_match_results_0 FOREIGN KEY (group_id) REFERENCES groups (group_id);
ALTER TABLE match_results ADD CONSTRAINT FK_match_results_1 FOREIGN KEY (imdb_id) REFERENCES title (imdb_id);


ALTER TABLE movie_is_on_platform ADD CONSTRAINT FK_movie_is_on_platform_0 FOREIGN KEY (platform_id) REFERENCES platforms (platform_id);
ALTER TABLE movie_is_on_platform ADD CONSTRAINT FK_movie_is_on_platform_1 FOREIGN KEY (imdb_id) REFERENCES title (imdb_id);


ALTER TABLE movies_is_genre ADD CONSTRAINT FK_movies_is_genre_0 FOREIGN KEY (genre_id) REFERENCES genres (genre_id);
ALTER TABLE movies_is_genre ADD CONSTRAINT FK_movies_is_genre_1 FOREIGN KEY (imdb_id) REFERENCES title (imdb_id);


ALTER TABLE platform_filter ADD CONSTRAINT FK_platform_filter_0 FOREIGN KEY (platform_id) REFERENCES platforms (platform_id);
ALTER TABLE platform_filter ADD CONSTRAINT FK_platform_filter_1 FOREIGN KEY (group_id) REFERENCES groups (group_id);


ALTER TABLE swipe_history ADD CONSTRAINT FK_swipe_history_0 FOREIGN KEY (user_id,group_id) REFERENCES group_members (user_id,group_id);
ALTER TABLE swipe_history ADD CONSTRAINT FK_swipe_history_1 FOREIGN KEY (imdb_id) REFERENCES title (imdb_id);


