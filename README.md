# 🏯 Sistema de Gestión Ninja - Naruto

Sistema cliente-servidor monolítico para la gestión de ninjas, misiones y aldeas del mundo Naruto.

## 🚀 Características

- **Gestión de Ninjas**: Registrar, consultar y listar ninjas con sus estadísticas
- **Gestión de Misiones**: Crear misiones con diferentes rangos y recompensas
- **Asignación de Misiones**: Validar rangos y asignar misiones a ninjas
- **Reportes**: Generar reportes de ninjas y misiones
- **Arquitectura Monolítica**: Backend y frontend en un solo despliegue

## 🛠️ Tecnologías

### Backend
- **Nest.js** con TypeScript
- **TypeORM** para base de datos
- **PostgreSQL** como base de datos
- **Validación** con class-validator

### Frontend
- **Angular** 15
- **TypeScript**
- **CSS3** con Grid y Flexbox

### Infraestructura
- **Docker** y **Docker Compose**
- **PostgreSQL** en contenedor
- **Nginx** para frontend

## 📋 Requisitos

- Node.js 18+
- Docker y Docker Compose
- PostgreSQL

## 🏃‍♂️ Instalación y Ejecución

--Validar docker

docker --version
docker-compose --versión
docker ps
docker images
up -d postgres
docker ps

--lanzar backend
npm run start:dev

--lanzar frontend
ng serve --open


### 1. Clonar el repositorio
```bash
git clone https://github.com/valentinegalindog/NARUTO-MANAGMENT-SYSTEM-UTADEO.git
cd naruto-management-system