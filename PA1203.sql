create database employeesDB;

use employeesDB;
create table employees(
employeeID int,
EmployeeName varchar(250),
age int,
JobDescription text);

desc employees;

select * from employees