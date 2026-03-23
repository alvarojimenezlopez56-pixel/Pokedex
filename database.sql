DROP DATABASE IF EXISTS pokedex_2026;
CREATE DATABASE pokedex_2026 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pokedex_2026;

-- Creación de la tabla Principal de Pokemon
CREATE TABLE pokemon (
    id INT UNSIGNED ZEROFILL AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    tipo_principal VARCHAR(20) NOT NULL,
    nivel INT DEFAULT 1,
    ataque INT DEFAULT 0,
    defensa INT DEFAULT 0,
    velocidad INT DEFAULT 0,
    entrenador_id INT UNSIGNED DEFAULT NULL
);

-- Creación de la tabla de Entrenadores
CREATE TABLE entrenadores (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    nivel INT DEFAULT 1,
    pueblo_natal VARCHAR(50)
);

-- Creación de la tabla de Gimnasios
CREATE TABLE gimnasios (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    ciudad VARCHAR(50) NOT NULL,
    tipo_especialidad VARCHAR(20),
    lider_id INT UNSIGNED,
    FOREIGN KEY (lider_id) REFERENCES entrenadores(id)
);

-- Relacionar pokemon con entrenadores
ALTER TABLE pokemon ADD CONSTRAINT fk_entrenador FOREIGN KEY (entrenador_id) REFERENCES entrenadores(id) ON DELETE SET NULL;

-- Insercción de Entrenadores iniciales
INSERT INTO entrenadores (nombre, nivel, pueblo_natal) VALUES
('Ash Ketchum', 10, 'Pueblo Paleta'),
('Misty', 12, 'Ciudad Celeste'),
('Brock', 15, 'Ciudad Plateada'),
('Gary Oak', 11, 'Pueblo Paleta'),
('Erika', 20, 'Ciudad Azulona');

-- Insercción de Gimnasios
INSERT INTO gimnasios (nombre, ciudad, tipo_especialidad, lider_id) VALUES
('Gimnasio Plateada', 'Ciudad Plateada', 'Roca', 3),
('Gimnasio Celeste', 'Ciudad Celeste', 'Agua', 2),
('Gimnasio Azulona', 'Ciudad Azulona', 'Planta', 5);

-- Insercción de datos (100 Pokemon variados para consultas)
-- Asignaremos algunos a entrenadores
INSERT INTO pokemon (nombre, tipo_principal, nivel, ataque, defensa, velocidad, entrenador_id) VALUES
('Bulbasaur', 'Planta', 5, 49, 49, 45, 1),
('Ivysaur', 'Planta', 16, 62, 63, 60, NULL),
('Venusaur', 'Planta', 32, 82, 83, 80, NULL),
('Charmander', 'Fuego', 5, 52, 43, 65, 1),
('Charmeleon', 'Fuego', 16, 64, 58, 80, NULL),
('Charizard', 'Fuego', 36, 84, 78, 100, NULL),
('Squirtle', 'Agua', 5, 48, 65, 43, 2),
('Wartortle', 'Agua', 16, 63, 80, 58, 2),
('Blastoise', 'Agua', 36, 83, 100, 78, NULL),
('Caterpie', 'Bicho', 3, 30, 35, 45, 1),
('Metapod', 'Bicho', 7, 20, 55, 30, NULL),
('Butterfree', 'Bicho', 10, 45, 50, 70, NULL),
('Weedle', 'Bicho', 3, 35, 30, 50, NULL),
('Kakuna', 'Bicho', 7, 25, 50, 35, NULL),
('Beedrill', 'Bicho', 10, 90, 40, 75, NULL),
('Pidgey', 'Normal', 3, 45, 40, 56, 1),
('Pidgeotto', 'Normal', 18, 60, 55, 71, NULL),
('Pidgeot', 'Normal', 36, 80, 75, 101, NULL),
('Rattata', 'Normal', 3, 56, 35, 72, 4),
('Raticate', 'Normal', 20, 81, 60, 97, 4),
('Spearow', 'Normal', 5, 60, 30, 70, NULL),
('Fearow', 'Normal', 20, 90, 65, 100, NULL),
('Ekans', 'Veneno', 8, 60, 44, 55, NULL),
('Arbok', 'Veneno', 22, 95, 69, 80, NULL),
('Pikachu', 'Eléctrico', 10, 55, 40, 90, 1),
('Raichu', 'Eléctrico', 30, 90, 55, 110, NULL),
('Sandshrew', 'Tierra', 12, 75, 85, 40, NULL),
('Sandslash', 'Tierra', 22, 100, 110, 65, NULL),
('Nidoran♀', 'Veneno', 5, 47, 52, 41, NULL),
('Nidorina', 'Veneno', 16, 62, 67, 56, NULL),
('Nidoqueen', 'Veneno', 36, 92, 87, 76, NULL),
('Nidoran♂', 'Veneno', 5, 57, 40, 50, NULL),
('Nidorino', 'Veneno', 16, 72, 57, 65, NULL),
('Nidoking', 'Veneno', 36, 102, 77, 85, NULL),
('Clefairy', 'Hada', 12, 45, 48, 35, NULL),
('Clefable', 'Hada', 30, 70, 73, 60, NULL),
('Vulpix', 'Fuego', 10, 41, 40, 65, NULL),
('Ninetales', 'Fuego', 30, 76, 75, 100, NULL),
('Jigglypuff', 'Normal', 8, 45, 20, 20, NULL),
('Wigglytuff', 'Normal', 25, 70, 45, 45, NULL),
('Zubat', 'Veneno', 8, 45, 35, 55, NULL),
('Golbat', 'Veneno', 22, 80, 70, 90, NULL),
('Oddish', 'Planta', 8, 50, 55, 30, 5),
('Gloom', 'Planta', 21, 65, 70, 40, 5),
('Vileplume', 'Planta', 30, 80, 85, 50, 5),
('Paras', 'Bicho', 6, 70, 55, 25, NULL),
('Parasect', 'Bicho', 24, 95, 80, 30, NULL),
('Venonat', 'Bicho', 10, 55, 50, 45, NULL),
('Venomoth', 'Bicho', 31, 65, 60, 90, NULL),
('Diglett', 'Tierra', 10, 55, 25, 95, NULL),
('Dugtrio', 'Tierra', 26, 80, 50, 120, NULL),
('Meowth', 'Normal', 12, 45, 35, 90, 4),
('Persian', 'Normal', 28, 70, 60, 115, 4),
('Psyduck', 'Agua', 14, 52, 48, 55, 2),
('Golduck', 'Agua', 33, 82, 78, 85, 2),
('Mankey', 'Lucha', 9, 80, 35, 70, NULL),
('Primeape', 'Lucha', 28, 105, 60, 95, NULL),
('Growlithe', 'Fuego', 12, 70, 45, 60, NULL),
('Arcanine', 'Fuego', 35, 110, 80, 95, NULL),
('Poliwag', 'Agua', 7, 50, 40, 90, NULL),
('Poliwhirl', 'Agua', 25, 65, 65, 90, NULL),
('Poliwrath', 'Agua', 40, 95, 95, 70, NULL),
('Abra', 'Psíquico', 5, 20, 15, 90, NULL),
('Kadabra', 'Psíquico', 16, 35, 30, 105, NULL),
('Alakazam', 'Psíquico', 36, 50, 45, 120, NULL),
('Machop', 'Lucha', 15, 80, 50, 35, NULL),
('Machoke', 'Lucha', 28, 100, 70, 45, NULL),
('Machamp', 'Lucha', 40, 130, 80, 55, NULL),
('Bellsprout', 'Planta', 6, 75, 35, 40, NULL),
('Weepinbell', 'Planta', 21, 90, 50, 55, NULL),
('Victreebel', 'Planta', 32, 105, 65, 70, NULL),
('Tentacool', 'Agua', 10, 40, 35, 70, NULL),
('Tentacruel', 'Agua', 30, 70, 65, 100, NULL),
('Geodude', 'Roca', 8, 80, 100, 20, 3),
('Graveler', 'Roca', 25, 95, 115, 35, 3),
('Golem', 'Roca', 40, 120, 130, 45, 3),
('Ponyta', 'Fuego', 15, 85, 55, 90, NULL),
('Rapidash', 'Fuego', 40, 100, 70, 105, NULL),
('Slowpoke', 'Agua', 12, 65, 65, 15, NULL),
('Slowbro', 'Agua', 37, 75, 110, 30, NULL),
('Magnemite', 'Eléctrico', 11, 35, 70, 45, NULL),
('Magneton', 'Eléctrico', 30, 60, 95, 70, NULL),
('Farfetch\'d', 'Normal', 20, 65, 55, 60, NULL),
('Doduo', 'Normal', 14, 85, 45, 75, NULL),
('Dodrio', 'Normal', 31, 110, 70, 100, NULL),
('Seel', 'Agua', 18, 45, 55, 45, NULL),
('Dewgong', 'Agua', 34, 70, 80, 70, NULL),
('Grimer', 'Veneno', 15, 80, 50, 25, NULL),
('Muk', 'Veneno', 38, 105, 75, 50, NULL),
('Shellder', 'Agua', 10, 65, 100, 40, NULL),
('Cloyster', 'Agua', 35, 95, 180, 70, NULL),
('Gastly', 'Fantasma', 12, 35, 30, 80, NULL),
('Haunter', 'Fantasma', 25, 50, 45, 95, NULL),
('Gengar', 'Fantasma', 40, 65, 60, 110, NULL),
('Onix', 'Roca', 18, 45, 160, 70, 3),
('Drowzee', 'Psíquico', 13, 48, 45, 42, NULL),
('Hypno', 'Psíquico', 26, 73, 70, 67, NULL),
('Krabby', 'Agua', 11, 105, 90, 50, NULL),
('Kingler', 'Agua', 28, 130, 115, 75, NULL),
('Voltorb', 'Eléctrico', 14, 30, 50, 100, NULL),
('Electrode', 'Eléctrico', 30, 50, 70, 140, NULL);

-- Vista del Top 10 Competitivo
CREATE OR REPLACE VIEW vista_top_competitivo AS
SELECT p.*, (p.ataque + p.defensa + p.velocidad) as total_stats, e.nombre as nombre_entrenador
FROM pokemon p
LEFT JOIN entrenadores e ON p.entrenador_id = e.id
ORDER BY total_stats DESC
LIMIT 10;
