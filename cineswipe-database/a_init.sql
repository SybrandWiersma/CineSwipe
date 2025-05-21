CREATE DATABASE IF NOT EXISTS cineswipe;
CREATE DATABASE IF NOT EXISTS cineswipe_test;

DROP USER IF EXISTS 'user'@'%';
CREATE USER IF NOT EXISTS 'user'@'%' IDENTIFIED BY 'password';

GRANT ALL PRIVILEGES ON cineswipe.* TO 'user'@'%';
GRANT ALL PRIVILEGES ON cineswipe_test.* TO 'user'@'%';
FLUSH PRIVILEGES;

USE cineswipe;

CREATE TABLE AppSettings (
  id INT NOT NULL AUTO_INCREMENT,
  swipe_count INT NOT NULL,
  settings_created DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);

INSERT INTO AppSettings (swipe_count) VALUES (10);

CREATE TABLE Genre (
  genre_id INT NOT NULL AUTO_INCREMENT,
  name VARCHAR(20) NOT NULL,
  PRIMARY KEY (genre_id)
);

CREATE TABLE Interest (
  interest_id INT NOT NULL AUTO_INCREMENT,
  name CHAR(10) NOT NULL,
  PRIMARY KEY (interest_id)
);

CREATE TABLE Language (
  language_id INT NOT NULL AUTO_INCREMENT,
  name CHAR(10) NOT NULL,
  PRIMARY KEY (language_id)
);

CREATE TABLE Movie (
  imdb_id CHAR(16) NOT NULL,
  title VARCHAR(255) NOT NULL,
  average_rating DECIMAL(3,1),
  runtime_min INT,
  age_rating VARCHAR(10),
  release_date DATE,
  trailer_url VARCHAR(255),
  poster_url VARCHAR(255),
  description VARCHAR(1048),
  PRIMARY KEY (imdb_id)
);

CREATE TABLE movie_genre (
  imdb_id CHAR(16) NOT NULL,
  genre_id INT NOT NULL,
  PRIMARY KEY (imdb_id, genre_id)
);

CREATE TABLE movie_interest (
  imdb_id CHAR(16) NOT NULL,
  interest_id INT NOT NULL,
  PRIMARY KEY (imdb_id, interest_id)
);

CREATE TABLE movie_language (
  imdb_id CHAR(16) NOT NULL,
  language_id INT NOT NULL,
  is_dub BIT(1) NOT NULL,
  is_sub BIT(1) NOT NULL,
  PRIMARY KEY (imdb_id, language_id)
);

CREATE TABLE Platform (
  platform_id INT NOT NULL AUTO_INCREMENT,
  name CHAR(10) NOT NULL,
  PRIMARY KEY (platform_id)
);

CREATE TABLE User (
  user_id INT NOT NULL AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(320) UNIQUE,
  password_hash VARCHAR(128) NOT NULL,
  is_admin BIT(1) NOT NULL DEFAULT 0,
  is_verified BIT(1) NOT NULL DEFAULT 0,
  is_guest BIT(1) NOT NULL DEFAULT 0,
  created DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id)
);

CREATE TABLE `Group` (
  group_id INT NOT NULL AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  join_code CHAR(10) NOT NULL UNIQUE,
  max_users INT NOT NULL DEFAULT 10,
  min_rating DECIMAL(3,1),
  filter_start_date DATE,
  filter_end_date DATE,
  filter_min_runtime INT,
  filter_max_runtime INT,
  owner_id INT NOT NULL,
  PRIMARY KEY (group_id)
);

CREATE TABLE in_group (
  group_id INT NOT NULL,
  user_id INT NOT NULL,
  PRIMARY KEY (group_id, user_id)
);

CREATE TABLE interest_filter (
  interest_id INT NOT NULL,
  group_id INT NOT NULL,
  PRIMARY KEY (interest_id, group_id)
);

CREATE TABLE language_filter (
  group_id INT NOT NULL,
  language_id INT NOT NULL,
  is_dub BIT(1) NOT NULL,
  is_sub BIT(1) NOT NULL,
  PRIMARY KEY (group_id, language_id)
);

CREATE TABLE MatchSession (
  match_session_id INT NOT NULL AUTO_INCREMENT,
  group_id INT NOT NULL,
  session_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (match_session_id)
);

CREATE TABLE movie_platform (
  imdb_id CHAR(16) NOT NULL,
  platform_id INT NOT NULL,
  PRIMARY KEY (imdb_id, platform_id)
);

CREATE TABLE platform_filter (
  platform_id INT NOT NULL,
  group_id INT NOT NULL,
  PRIMARY KEY (platform_id, group_id)
);

CREATE TABLE Results (
  imdb_id CHAR(16) NOT NULL,
  match_session_id INT NOT NULL,
  accepted BIT(1) NOT NULL DEFAULT 0,
  placement SMALLINT,
  PRIMARY KEY (imdb_id, match_session_id)
);

CREATE TABLE Swipe (
  user_id INT NOT NULL,
  imdb_id CHAR(16) NOT NULL,
  match_session_id INT NOT NULL,
  result SMALLINT,
  date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, imdb_id, match_session_id)
);

CREATE TABLE genre_filter (
  group_id INT NOT NULL,
  genre_id INT NOT NULL,
  PRIMARY KEY (group_id, genre_id)
);

ALTER TABLE movie_genre ADD CONSTRAINT FK_movie_genre_0 FOREIGN KEY (imdb_id) REFERENCES Movie (imdb_id);
ALTER TABLE movie_genre ADD CONSTRAINT FK_movie_genre_1 FOREIGN KEY (genre_id) REFERENCES Genre (genre_id);

ALTER TABLE movie_interest ADD CONSTRAINT FK_movie_interest_0 FOREIGN KEY (imdb_id) REFERENCES Movie (imdb_id);
ALTER TABLE movie_interest ADD CONSTRAINT FK_movie_interest_1 FOREIGN KEY (interest_id) REFERENCES Interest (interest_id);

ALTER TABLE movie_language ADD CONSTRAINT FK_movie_language_0 FOREIGN KEY (imdb_id) REFERENCES Movie (imdb_id);
ALTER TABLE movie_language ADD CONSTRAINT FK_movie_language_1 FOREIGN KEY (language_id) REFERENCES Language (language_id);

ALTER TABLE `Group` ADD CONSTRAINT FK_group_owner FOREIGN KEY (owner_id) REFERENCES User(user_id);

ALTER TABLE in_group ADD CONSTRAINT FK_in_group_0 FOREIGN KEY (group_id) REFERENCES `Group` (group_id);
ALTER TABLE in_group ADD CONSTRAINT FK_in_group_1 FOREIGN KEY (user_id) REFERENCES User (user_id);

ALTER TABLE interest_filter ADD CONSTRAINT FK_interest_filter_0 FOREIGN KEY (interest_id) REFERENCES Interest (interest_id);
ALTER TABLE interest_filter ADD CONSTRAINT FK_interest_filter_1 FOREIGN KEY (group_id) REFERENCES `Group` (group_id);

ALTER TABLE language_filter ADD CONSTRAINT FK_language_filter_0 FOREIGN KEY (group_id) REFERENCES `Group` (group_id);
ALTER TABLE language_filter ADD CONSTRAINT FK_language_filter_1 FOREIGN KEY (language_id) REFERENCES Language (language_id);

ALTER TABLE MatchSession ADD CONSTRAINT FK_MatchSession_0 FOREIGN KEY (group_id) REFERENCES `Group` (group_id);

ALTER TABLE movie_platform ADD CONSTRAINT FK_movie_platform_0 FOREIGN KEY (imdb_id) REFERENCES Movie (imdb_id);
ALTER TABLE movie_platform ADD CONSTRAINT FK_movie_platform_1 FOREIGN KEY (platform_id) REFERENCES Platform (platform_id);

ALTER TABLE platform_filter ADD CONSTRAINT FK_platform_filter_0 FOREIGN KEY (platform_id) REFERENCES Platform (platform_id);
ALTER TABLE platform_filter ADD CONSTRAINT FK_platform_filter_1 FOREIGN KEY (group_id) REFERENCES `Group` (group_id);

ALTER TABLE Results ADD CONSTRAINT FK_Results_0 FOREIGN KEY (imdb_id) REFERENCES Movie (imdb_id);
ALTER TABLE Results ADD CONSTRAINT FK_Results_1 FOREIGN KEY (match_session_id) REFERENCES MatchSession (match_session_id);

ALTER TABLE Swipe ADD CONSTRAINT FK_Swipe_0 FOREIGN KEY (user_id) REFERENCES User (user_id);
ALTER TABLE Swipe ADD CONSTRAINT FK_Swipe_1 FOREIGN KEY (imdb_id) REFERENCES Movie (imdb_id);
ALTER TABLE Swipe ADD CONSTRAINT FK_Swipe_2 FOREIGN KEY (match_session_id) REFERENCES MatchSession (match_session_id);

ALTER TABLE genre_filter ADD CONSTRAINT FK_genre_filter_0 FOREIGN KEY (group_id) REFERENCES `Group` (group_id);
ALTER TABLE genre_filter ADD CONSTRAINT FK_genre_filter_1 FOREIGN KEY (genre_id) REFERENCES Genre (genre_id);

USE cineswipe_test;

CREATE TABLE AppSettings (
  id INT NOT NULL AUTO_INCREMENT,
  swipe_count INT NOT NULL,
  settings_created DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);

INSERT INTO AppSettings (swipe_count) VALUES (10);

CREATE TABLE Genre (
  genre_id INT NOT NULL AUTO_INCREMENT,
  name VARCHAR(20) NOT NULL,
  PRIMARY KEY (genre_id)
);

CREATE TABLE Interest (
  interest_id INT NOT NULL AUTO_INCREMENT,
  name CHAR(10) NOT NULL,
  PRIMARY KEY (interest_id)
);

CREATE TABLE Language (
  language_id INT NOT NULL AUTO_INCREMENT,
  name CHAR(10) NOT NULL,
  PRIMARY KEY (language_id)
);

CREATE TABLE Movie (
  imdb_id CHAR(16) NOT NULL,
  title VARCHAR(255) NOT NULL,
  average_rating DECIMAL(3,1),
  runtime_min INT,
  age_rating VARCHAR(10),
  release_date DATE,
  trailer_url VARCHAR(255),
  poster_url VARCHAR(255),
  description VARCHAR(1048),
  PRIMARY KEY (imdb_id)
);

CREATE TABLE movie_genre (
  imdb_id CHAR(16) NOT NULL,
  genre_id INT NOT NULL,
  PRIMARY KEY (imdb_id, genre_id)
);

CREATE TABLE movie_interest (
  imdb_id CHAR(16) NOT NULL,
  interest_id INT NOT NULL,
  PRIMARY KEY (imdb_id, interest_id)
);

CREATE TABLE movie_language (
  imdb_id CHAR(16) NOT NULL,
  language_id INT NOT NULL,
  is_dub BIT(1) NOT NULL,
  is_sub BIT(1) NOT NULL,
  PRIMARY KEY (imdb_id, language_id)
);

CREATE TABLE Platform (
  platform_id INT NOT NULL AUTO_INCREMENT,
  name CHAR(10) NOT NULL,
  PRIMARY KEY (platform_id)
);

CREATE TABLE User (
  user_id INT NOT NULL AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(320) UNIQUE,
  password_hash VARCHAR(128) NOT NULL,
  is_admin BIT(1) NOT NULL DEFAULT 0,
  is_verified BIT(1) NOT NULL DEFAULT 0,
  is_guest BIT(1) NOT NULL DEFAULT 0,
  created DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id)
);

CREATE TABLE `Group` (
  group_id INT NOT NULL AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  join_code CHAR(10) NOT NULL UNIQUE,
  max_users INT NOT NULL DEFAULT 10,
  min_rating DECIMAL(3,1),
  filter_start_date DATE,
  filter_end_date DATE,
  filter_min_runtime INT,
  filter_max_runtime INT,
  owner_id INT NOT NULL,
  PRIMARY KEY (group_id)
);

CREATE TABLE in_group (
  group_id INT NOT NULL,
  user_id INT NOT NULL,
  PRIMARY KEY (group_id, user_id)
);

CREATE TABLE interest_filter (
  interest_id INT NOT NULL,
  group_id INT NOT NULL,
  PRIMARY KEY (interest_id, group_id)
);

CREATE TABLE language_filter (
  group_id INT NOT NULL,
  language_id INT NOT NULL,
  is_dub BIT(1) NOT NULL,
  is_sub BIT(1) NOT NULL,
  PRIMARY KEY (group_id, language_id)
);

CREATE TABLE MatchSession (
  match_session_id INT NOT NULL AUTO_INCREMENT,
  group_id INT NOT NULL,
  session_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (match_session_id)
);

CREATE TABLE movie_platform (
  imdb_id CHAR(16) NOT NULL,
  platform_id INT NOT NULL,
  PRIMARY KEY (imdb_id, platform_id)
);

CREATE TABLE platform_filter (
  platform_id INT NOT NULL,
  group_id INT NOT NULL,
  PRIMARY KEY (platform_id, group_id)
);

CREATE TABLE Results (
  imdb_id CHAR(16) NOT NULL,
  match_session_id INT NOT NULL,
  accepted BIT(1) NOT NULL DEFAULT 0,
  placement SMALLINT,
  PRIMARY KEY (imdb_id, match_session_id)
);

CREATE TABLE Swipe (
  user_id INT NOT NULL,
  imdb_id CHAR(16) NOT NULL,
  match_session_id INT NOT NULL,
  result SMALLINT,
  date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, imdb_id, match_session_id)
);

CREATE TABLE genre_filter (
  group_id INT NOT NULL,
  genre_id INT NOT NULL,
  PRIMARY KEY (group_id, genre_id)
);

ALTER TABLE movie_genre ADD CONSTRAINT FK_movie_genre_0 FOREIGN KEY (imdb_id) REFERENCES Movie (imdb_id);
ALTER TABLE movie_genre ADD CONSTRAINT FK_movie_genre_1 FOREIGN KEY (genre_id) REFERENCES Genre (genre_id);

ALTER TABLE movie_interest ADD CONSTRAINT FK_movie_interest_0 FOREIGN KEY (imdb_id) REFERENCES Movie (imdb_id);
ALTER TABLE movie_interest ADD CONSTRAINT FK_movie_interest_1 FOREIGN KEY (interest_id) REFERENCES Interest (interest_id);

ALTER TABLE movie_language ADD CONSTRAINT FK_movie_language_0 FOREIGN KEY (imdb_id) REFERENCES Movie (imdb_id);
ALTER TABLE movie_language ADD CONSTRAINT FK_movie_language_1 FOREIGN KEY (language_id) REFERENCES Language (language_id);

ALTER TABLE `Group` ADD CONSTRAINT FK_group_owner FOREIGN KEY (owner_id) REFERENCES User(user_id);

ALTER TABLE in_group ADD CONSTRAINT FK_in_group_0 FOREIGN KEY (group_id) REFERENCES `Group` (group_id);
ALTER TABLE in_group ADD CONSTRAINT FK_in_group_1 FOREIGN KEY (user_id) REFERENCES User (user_id);

ALTER TABLE interest_filter ADD CONSTRAINT FK_interest_filter_0 FOREIGN KEY (interest_id) REFERENCES Interest (interest_id);
ALTER TABLE interest_filter ADD CONSTRAINT FK_interest_filter_1 FOREIGN KEY (group_id) REFERENCES `Group` (group_id);

ALTER TABLE language_filter ADD CONSTRAINT FK_language_filter_0 FOREIGN KEY (group_id) REFERENCES `Group` (group_id);
ALTER TABLE language_filter ADD CONSTRAINT FK_language_filter_1 FOREIGN KEY (language_id) REFERENCES Language (language_id);

ALTER TABLE MatchSession ADD CONSTRAINT FK_MatchSession_0 FOREIGN KEY (group_id) REFERENCES `Group` (group_id);

ALTER TABLE movie_platform ADD CONSTRAINT FK_movie_platform_0 FOREIGN KEY (imdb_id) REFERENCES Movie (imdb_id);
ALTER TABLE movie_platform ADD CONSTRAINT FK_movie_platform_1 FOREIGN KEY (platform_id) REFERENCES Platform (platform_id);

ALTER TABLE platform_filter ADD CONSTRAINT FK_platform_filter_0 FOREIGN KEY (platform_id) REFERENCES Platform (platform_id);
ALTER TABLE platform_filter ADD CONSTRAINT FK_platform_filter_1 FOREIGN KEY (group_id) REFERENCES `Group` (group_id);

ALTER TABLE Results ADD CONSTRAINT FK_Results_0 FOREIGN KEY (imdb_id) REFERENCES Movie (imdb_id);
ALTER TABLE Results ADD CONSTRAINT FK_Results_1 FOREIGN KEY (match_session_id) REFERENCES MatchSession (match_session_id);

ALTER TABLE Swipe ADD CONSTRAINT FK_Swipe_0 FOREIGN KEY (user_id) REFERENCES User (user_id);
ALTER TABLE Swipe ADD CONSTRAINT FK_Swipe_1 FOREIGN KEY (imdb_id) REFERENCES Movie (imdb_id);
ALTER TABLE Swipe ADD CONSTRAINT FK_Swipe_2 FOREIGN KEY (match_session_id) REFERENCES MatchSession (match_session_id);

ALTER TABLE genre_filter ADD CONSTRAINT FK_genre_filter_0 FOREIGN KEY (group_id) REFERENCES `Group` (group_id);
ALTER TABLE genre_filter ADD CONSTRAINT FK_genre_filter_1 FOREIGN KEY (genre_id) REFERENCES Genre (genre_id);