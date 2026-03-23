# 🌟 Pokédex Avanzada: Proyecto Integrado (React + Node + MySQL)

![Pokédex Banner](https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png)

Una aplicación web completa (*Full Stack*) que simula un entorno completo de gestión de la Pokédex. Destaca por su estética moderna basada en interfaz interactiva y dinámica, y un backend robusto que garantiza la integridad de los datos mediante operaciones SQL complejas.

## ✨ Características Principales

*   **🏆 Salón de la Fama (Vistas SQL):** Integración con consultas de bases de datos utilizando vistas precalculadas (`vista_top_competitivo`) para determinar dinámicamente el Top 10 de Pokémon basándose en la suma de sus estadísticas (Ataque, Defensa y Velocidad).
*   **⚡ Sistema de Captura (INSERT):** Captura Pokémon salvajes con asignación de estadísticas aleatorias para conformar tu equipo.
*   **⚔️ Entrenamiento Evolutivo (UPDATE):** Mejora tu equipo con un sistema de experiencia y niveles que activa evoluciones dinámicas una vez que el Pokémon alcanza el requisito necesario, otorgando una mejora masiva de estadísticas.
*   **🔄 Centro de Intercambio (Transacciones SQL):** Operación atómica de intercambio de criaturas entre dos entrenadores. El backend protege tus datos ejecutando todo en bloque usando `START TRANSACTION` junto con un `COMMIT` (éxito) o `ROLLBACK` en caso de error para evitar corrupciones de datos.
*   **🗑️ Liberar (DELETE):** Deshazte de los Pokémon que ya no forman parte principal de tu estrategia.
*   **📊 Batallas de Arena:** Sistema visual de interfaz de usuario donde comparar y simular batallas en función de la fuerza y estadísticas de cada contendiente.

## 💻 Arquitectura Tecnológica

| Entorno    | Stack / Tecnología                        |
| :--------- | :---------------------------------------- |
| **Frontend** | React, Vite, Axios, *lucide-react* (Para UI moderna) |
| **Backend**  | Node.js, Express, `mysql2/promise`, `dotenv` |
| **BBDD**| MySQL (Uso de Restricciones, Integridad referencial, Vistas y Transacciones) |

## 🚀 Instalación y Despliegue

### 1. Preparación de la Base de Datos
Importar el archivo SQL que prepara todo el esquema relacional en MySQL:
```bash
mysql -u root -p < database.sql
```
*(Asegúrate de configurar las credenciales correctas en tu archivo de variables de entorno `.env` en la carpeta `backend`)*

### 2. Arrancar el Backend / API REST
```bash
cd backend
npm install
node server.js
```
*El servidor de desarrollo servirá la API JSON por defecto en `http://localhost:3000`*

### 3. Levantar la Interfaz Visual (Frontend)
Abre otra terminal simultánea enfocada al cliente:
```bash
cd frontend
npm install
npm run dev
```
*Accede localmente desde tu navegador a modo app en `http://localhost:5173/`*

---
> 💡 *Desarrollado y estructurado con el objetivo de estudiar y demostrar competencias técnicas completas: Patrones cliente-servidor, consumo de APIs REST, y manejo transaccional de Bases de Datos en casos de uso práctico.*
