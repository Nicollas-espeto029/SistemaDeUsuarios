CREATE DATABASE SistemaDeUsuarios;
USE SistemaDeUsuarios;

CREATE TABLE Usuarios (
id_Usuario INT PRIMARY KEY AUTO_INCREMENT,
nome VARCHAR (50) NOT NULL,
email VARCHAR (320) NOT NULL UNIQUE,
senha CHAR (60) NOT NULL
);

INSERT INTO Usuarios (nome, email, senha) VALUES
('Nicollas de Oliveira', 'nicollas.om22@gmail.com', '$2a$12$V9fBR8nCWGKtkj6YBOI4U.YNf6JmqQSaTlelSkGgGAOVgSJq9Ez.e');

SELECT * FROM Usuarios;

DROP DATABASE SistemaDeUsuarios