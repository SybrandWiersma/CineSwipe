CREATE TABLE AppSettings (
 id INT NOT NULL,
 swipe_count INT,
 settings_created DATE
);

ALTER TABLE AppSettings ADD CONSTRAINT PK_AppSettings PRIMARY KEY (id);


CREATE TABLE Genre (
 genre_id INT NOT NULL,
 name VARCHAR(20)
);

ALTER TABLE Genre ADD CONSTRAINT PK_Genre PRIMARY KEY (genre_id);


CREATE TABLE Interest (
 interest_id INT NOT NULL,
 name CHAR(10)
);

ALTER TABLE Interest ADD CONSTRAINT PK_Interest PRIMARY KEY (interest_id);


CREATE TABLE Language (
 language_id INT NOT NULL,
 name CHAR(10)
);

ALTER TABLE Language ADD CONSTRAINT PK_Language PRIMARY KEY (language_id);


CREATE TABLE Movie (
 imdb_id CHAR(16) NOT NULL,
 title VARCHAR(255),
 average_rating DECIMAL(3),
 runtime_min INT,
 age_rating VARCHAR(10),
 release_date DATE,
 trailer_url VARCHAR(255),
 poster_url VARCHAR(255),
 description VARCHAR(1048)
);

ALTER TABLE Movie ADD CONSTRAINT PK_Movie PRIMARY KEY (imdb_id);


CREATE TABLE movie_genre (
 imdb_id CHAR(16) NOT NULL,
 genre_id INT NOT NULL
);

ALTER TABLE movie_genre ADD CONSTRAINT PK_movie_genre PRIMARY KEY (imdb_id,genre_id);


CREATE TABLE movie_interest (
 imdb_id CHAR(16) NOT NULL,
 interest_id INT NOT NULL
);

ALTER TABLE movie_interest ADD CONSTRAINT PK_movie_interest PRIMARY KEY (imdb_id,interest_id);


CREATE TABLE movie_language (
 imdb_id CHAR(16) NOT NULL,
 language_id INT NOT NULL,
 is_dub BIT(1),
 is_sub BIT(1)
);

ALTER TABLE movie_language ADD CONSTRAINT PK_movie_language PRIMARY KEY (imdb_id,language_id);


CREATE TABLE Platform (
 platform_id INT NOT NULL,
 name CHAR(10)
);

ALTER TABLE Platform ADD CONSTRAINT PK_Platform PRIMARY KEY (platform_id);


CREATE TABLE User (
 user_id INT NOT NULL,
 name VARCHAR(255),
 email VARCHAR(320),
 password_hash VARCHAR(128),
 is_admin SMALLINT,
 is_verified SMALLINT,
 is_guest BIT(1)
);

ALTER TABLE User ADD CONSTRAINT PK_User PRIMARY KEY (user_id);


CREATE TABLE Group (
 group_id INT NOT NULL,
 name VARCHAR(255),
 join_code CHAR(10),
 max_users INT,
 min_rating DECIMAL(3),
 filter_start_date DATE,
 filter_end_date DATE,
 filter_min_runtime INT,
 filter_max_runtime INT,
 owner_id INT,
 filter_isMovie BIT(1)
);

ALTER TABLE Group ADD CONSTRAINT PK_Group PRIMARY KEY (group_id);


CREATE TABLE in_group (
 group_id INT NOT NULL,
 user_id INT NOT NULL
);

ALTER TABLE in_group ADD CONSTRAINT PK_in_group PRIMARY KEY (group_id,user_id);


CREATE TABLE interest_filter (
 interest_id INT NOT NULL,
 group_id INT NOT NULL
);

ALTER TABLE interest_filter ADD CONSTRAINT PK_interest_filter PRIMARY KEY (interest_id,group_id);


CREATE TABLE language_filter (
 group_id INT NOT NULL,
 language_id INT NOT NULL,
 is_dub BIT(1),
 is_sub BIT(1)
);

ALTER TABLE language_filter ADD CONSTRAINT PK_language_filter PRIMARY KEY (group_id,language_id);


CREATE TABLE MatchSession (
 match_session_id INT NOT NULL,
 group_id INT NOT NULL,
 session_date DATE
);

ALTER TABLE MatchSession ADD CONSTRAINT PK_MatchSession PRIMARY KEY (match_session_id);


CREATE TABLE movie_platform (
 imdb_id CHAR(16) NOT NULL,
 platform_id INT NOT NULL
);

ALTER TABLE movie_platform ADD CONSTRAINT PK_movie_platform PRIMARY KEY (imdb_id,platform_id);


CREATE TABLE platform_filter (
 platform_id INT NOT NULL,
 group_id INT NOT NULL
);

ALTER TABLE platform_filter ADD CONSTRAINT PK_platform_filter PRIMARY KEY (platform_id,group_id);


CREATE TABLE Results (
 imdb_id CHAR(16) NOT NULL,
 match_session_id INT NOT NULL,
 accepted BIT(1),
 placement SMALLINT
);

ALTER TABLE Results ADD CONSTRAINT PK_Results PRIMARY KEY (imdb_id,match_session_id);


CREATE TABLE Swipe (
 user_id INT NOT NULL,
 imdb_id CHAR(16) NOT NULL,
 match_session_id INT NOT NULL,
 result SMALLINT,
 date DATE
);

ALTER TABLE Swipe ADD CONSTRAINT PK_Swipe PRIMARY KEY (user_id,imdb_id,match_session_id);


CREATE TABLE genre_filter (
 group_id INT NOT NULL,
 genre_id INT NOT NULL
);

ALTER TABLE genre_filter ADD CONSTRAINT PK_genre_filter PRIMARY KEY (group_id,genre_id);


ALTER TABLE movie_genre ADD CONSTRAINT FK_movie_genre_0 FOREIGN KEY (imdb_id) REFERENCES Movie (imdb_id);
ALTER TABLE movie_genre ADD CONSTRAINT FK_movie_genre_1 FOREIGN KEY (genre_id) REFERENCES Genre (genre_id);


ALTER TABLE movie_interest ADD CONSTRAINT FK_movie_interest_0 FOREIGN KEY (imdb_id) REFERENCES Movie (imdb_id);
ALTER TABLE movie_interest ADD CONSTRAINT FK_movie_interest_1 FOREIGN KEY (interest_id) REFERENCES Interest (interest_id);


ALTER TABLE movie_language ADD CONSTRAINT FK_movie_language_0 FOREIGN KEY (imdb_id) REFERENCES Movie (imdb_id);
ALTER TABLE movie_language ADD CONSTRAINT FK_movie_language_1 FOREIGN KEY (language_id) REFERENCES Language (language_id);


ALTER TABLE in_group ADD CONSTRAINT FK_in_group_0 FOREIGN KEY (group_id) REFERENCES Group (group_id);
ALTER TABLE in_group ADD CONSTRAINT FK_in_group_1 FOREIGN KEY (user_id) REFERENCES User (user_id);


ALTER TABLE interest_filter ADD CONSTRAINT FK_interest_filter_0 FOREIGN KEY (interest_id) REFERENCES Interest (interest_id);
ALTER TABLE interest_filter ADD CONSTRAINT FK_interest_filter_1 FOREIGN KEY (group_id) REFERENCES Group (group_id);


ALTER TABLE language_filter ADD CONSTRAINT FK_language_filter_0 FOREIGN KEY (group_id) REFERENCES Group (group_id);
ALTER TABLE language_filter ADD CONSTRAINT FK_language_filter_1 FOREIGN KEY (language_id) REFERENCES Language (language_id);


ALTER TABLE MatchSession ADD CONSTRAINT FK_MatchSession_0 FOREIGN KEY (group_id) REFERENCES Group (group_id);


ALTER TABLE movie_platform ADD CONSTRAINT FK_movie_platform_0 FOREIGN KEY (imdb_id) REFERENCES Movie (imdb_id);
ALTER TABLE movie_platform ADD CONSTRAINT FK_movie_platform_1 FOREIGN KEY (platform_id) REFERENCES Platform (platform_id);


ALTER TABLE platform_filter ADD CONSTRAINT FK_platform_filter_0 FOREIGN KEY (platform_id) REFERENCES Platform (platform_id);
ALTER TABLE platform_filter ADD CONSTRAINT FK_platform_filter_1 FOREIGN KEY (group_id) REFERENCES Group (group_id);


ALTER TABLE Results ADD CONSTRAINT FK_Results_0 FOREIGN KEY (imdb_id) REFERENCES Movie (imdb_id);
ALTER TABLE Results ADD CONSTRAINT FK_Results_1 FOREIGN KEY (match_session_id) REFERENCES MatchSession (match_session_id);


ALTER TABLE Swipe ADD CONSTRAINT FK_Swipe_0 FOREIGN KEY (user_id) REFERENCES User (user_id);
ALTER TABLE Swipe ADD CONSTRAINT FK_Swipe_1 FOREIGN KEY (imdb_id) REFERENCES Movie (imdb_id);
ALTER TABLE Swipe ADD CONSTRAINT FK_Swipe_2 FOREIGN KEY (match_session_id) REFERENCES MatchSession (match_session_id);


ALTER TABLE genre_filter ADD CONSTRAINT FK_genre_filter_0 FOREIGN KEY (group_id) REFERENCES Group (group_id);
ALTER TABLE genre_filter ADD CONSTRAINT FK_genre_filter_1 FOREIGN KEY (genre_id) REFERENCES Genre (genre_id);


