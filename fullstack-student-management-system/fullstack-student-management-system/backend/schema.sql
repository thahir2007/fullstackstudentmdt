CREATE DATABASE IF NOT EXISTS student_management_db;
USE student_management_db;

CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  reg_no VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(150) NOT NULL UNIQUE,
  department VARCHAR(100) NOT NULL,
  year VARCHAR(20) NOT NULL,
  phone VARCHAR(15) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT IGNORE INTO students (name, reg_no, email, department, year, phone)
VALUES
  ('Mohammed Thahir N. A.', '110124205042', 'namohammedthahir@gmail.com', 'CSE (AI & ML)', 'III Year', '7810014108'),
  ('Aarav Krishnan', '110124104019', 'aarav.k@example.edu', 'Computer Science (CSE)', 'II Year', '9840123456');
