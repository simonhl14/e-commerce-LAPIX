# Despliegue e Instalación

Para poner a andar y levantar eficientemente y emular un entorno de Testeos al cien por ciento para la infraestructura Frontend Frontend y las API del Backend.

### 1. Requisitos Preliminares (Tu Sistema)
- Una implementación de Runtime PHP mayor al 8.2+.
- Framework en RAM Deno para los *Node Ecosystems* de servidor alterno.
- MariaDB o MySQL Relacional Local o en entorno Dockerizado.

---

### Módulo Backend (Configuración de Base Central)
Entra en la pestaña terminal primaria y sigue este paso sobre tu carpeta del proyecto e-commerce:

1. **Instalar Dependencias Laravel e ignorar dependencias no subidas (Si clonas por primera vez)**:
   ```bash
   composer install
   ```
2. **Entorno y Conexiones (.env)**: Configura las variables base clonando el `.env.example` y acoplando los campos `DB_DATABASE`, `DB_USERNAME`, a tu base conectada.
3. **Escalar Arquitectura Transaccional DB (SQL)**: Construir tus estructuras tablas corriendo sus migraciones en conjunto:
   ```bash
   php artisan migrate
   ```
   *(Bonus)*: El entorno está validado para Sembrar 30 productos si lo deseas ejecutando al final del comando migratorio el flag: `--seed`.
4. **Levantar Máquina de Servicio al Internet**:
   ```bash
   php artisan serve
   ```
   A esta altura tendrás exitosamente en funcionamiento la infraestructura base de tu app amarrada para tu escucha sobre http://localhost:8000.

---

### Módulo Frontend Virtualizado (Client Interface)
Una segunda pestaña se destinaría al marco gráfico Reactivo y SEO, localizado en `/frontend`.

1. **Trasladarse al núcleo interactivo**: 
   ```bash
   cd frontend
   ```
2. **Correr e Inicializar las dependencias nativas**:
   ```bash
   deno task start
   ```
   *(El motor generará manifiestos base si es su pre-compilación inicial).*
3. Visita de forma rápida el portal gráfico final renderizado acudiendo a su host principal **http://localhost:3000** interactuando a lo grande y bajo un flujo íntegro transaccional.
