-- Eliminar tablas si existen (en orden correcto por dependencias)
DROP TABLE IF EXISTS ninja_jutsus CASCADE;
DROP TABLE IF EXISTS ninja_misiones CASCADE;
DROP TABLE IF EXISTS ninjas CASCADE;
DROP TABLE IF EXISTS misiones CASCADE;
DROP TABLE IF EXISTS jutsus CASCADE;
DROP TABLE IF EXISTS aldeas CASCADE;

-- Tabla de Aldeas
CREATE TABLE aldeas (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    pais VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Jutsus
CREATE TABLE jutsus (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    tipo VARCHAR(50) NOT NULL,
    descripcion TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Ninjas
CREATE TABLE ninjas (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    rango VARCHAR(10) CHECK (rango IN ('Genin', 'Chūnin', 'Jōnin')) NOT NULL,
    ataque INTEGER NOT NULL CHECK (ataque >= 0 AND ataque <= 100),
    defensa INTEGER NOT NULL CHECK (defensa >= 0 AND defensa <= 100),
    chakra INTEGER NOT NULL CHECK (chakra >= 0 AND chakra <= 100),
    aldea_id INTEGER REFERENCES aldeas(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Misiones
CREATE TABLE misiones (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    rango VARCHAR(1) CHECK (rango IN ('D', 'C', 'B', 'A', 'S')) NOT NULL,
    recompensa DECIMAL(10,2) NOT NULL CHECK (recompensa >= 0),
    requisito_rango VARCHAR(10) CHECK (requisito_rango IN ('Genin', 'Chūnin', 'Jōnin')) NOT NULL,
    descripcion TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de relación Ninja-Jutsus
CREATE TABLE ninja_jutsus (
    ninja_id INTEGER REFERENCES ninjas(id) ON DELETE CASCADE,
    jutsu_id INTEGER REFERENCES jutsus(id) ON DELETE CASCADE,
    aprendido_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (ninja_id, jutsu_id)
);

-- Tabla de relación Ninja-Misiones
CREATE TABLE ninja_misiones (
    id SERIAL PRIMARY KEY,
    ninja_id INTEGER REFERENCES ninjas(id) ON DELETE CASCADE,
    mision_id INTEGER REFERENCES misiones(id) ON DELETE CASCADE,
    fecha_asignacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_completacion TIMESTAMP NULL,
    estado VARCHAR(20) CHECK (estado IN ('asignada', 'completada', 'fallida')) DEFAULT 'asignada',
    UNIQUE(ninja_id, mision_id)
);

-- Insertar datos iniciales
INSERT INTO aldeas (nombre, pais) VALUES 
('Konohagakure', 'País del Fuego'),
('Sunagakure', 'País del Viento'),
('Kirigakure', 'País del Agua'),
('Iwagakure', 'País de la Tierra'),
('Kumogakure', 'País del Rayo');

INSERT INTO jutsus (nombre, tipo, descripcion) VALUES 
('Rasengan', 'Ofensivo', 'Esfera de chakra que gira a alta velocidad'),
('Chidori', 'Ofensivo', 'Técnica de rayo concentrado en la mano'),
('Sharingan', 'Genjutsu', 'Hereditario del clan Uchiha'),
('Byakugan', 'Percepción', 'Hereditario del clan Hyuga'),
('Kage Bunshin', 'Utilidad', 'Técnica de clones de sombra');

INSERT INTO ninjas (nombre, rango, ataque, defensa, chakra, aldea_id) VALUES 
('Naruto Uzumaki', 'Genin', 85, 70, 95, 1),
('Sasuke Uchiha', 'Genin', 80, 65, 75, 1),
('Sakura Haruno', 'Genin', 60, 55, 60, 1),
('Kakashi Hatake', 'Jōnin', 90, 80, 85, 1);

INSERT INTO misiones (nombre, rango, recompensa, requisito_rango, descripcion) VALUES 
('Recoger hierbas medicinales', 'D', 500.00, 'Genin', 'Misión de recolección en el bosque'),
('Escolta a mercader', 'C', 2000.00, 'Chūnin', 'Protección durante viaje comercial'),
('Capturar ninja renegado', 'B', 5000.00, 'Chūnin', 'Búsqueda y captura de criminal'),
('Investigación de inteligencia', 'A', 10000.00, 'Jōnin', 'Misión de infiltración en territorio enemigo'),
('Protección del Hokage', 'S', 25000.00, 'Jōnin', 'Seguridad personal del líder de la aldea');

INSERT INTO ninja_jutsus (ninja_id, jutsu_id) VALUES 
(1, 1), (1, 5),  -- Naruto: Rasengan, Kage Bunshin
(2, 2), (2, 3),  -- Sasuke: Chidori, Sharingan
(4, 1), (4, 2), (4, 3); -- Kakashi: Rasengan, Chidori, Sharingan