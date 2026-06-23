create database playersDB;

use playersDB;
create table players(
playerID int,
playerName varchar(250),
age int);

show tables;

insert into players(playerID,playerName,age)
values 
(001,'lesedi',33),
(002,'kgalalelo',31),
(003,'khumo',22),
(004,'kganya',41);

select *
from players
where age > 25 AND playerID = 2;