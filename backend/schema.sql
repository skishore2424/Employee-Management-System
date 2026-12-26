CREATE DATABASE IF NOT EXISTS employee_management;
USE employee_management;

CREATE TABLE IF NOT EXISTS employees (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100)  NOT NULL,
  age        INT           NOT NULL,
  gender     VARCHAR(20)   NOT NULL,
  department VARCHAR(100)  NOT NULL,
  salary     DECIMAL(10,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS attendance (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  employee_id     INT         NOT NULL,
  attendance_date DATE        NOT NULL,
  status          VARCHAR(20) NOT NULL,
  -- One attendance record per employee per date
  UNIQUE KEY uq_employee_date (employee_id, attendance_date),
  CONSTRAINT fk_attendance_employee
    FOREIGN KEY (employee_id) REFERENCES employees(id)
    ON DELETE CASCADE
);
