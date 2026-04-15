# Introducción

## Descripción del Sistema
Esta plataforma es una aplicación web de E-Commerce especializada en productos de tecnología. El sistema centraliza el control del catálogo de productos y facilita una gestión concurrente y robusta del inventario.

## Objetivo
Proveer una solución rápida, segura y altamente desacoplada que permita listar, crear y actualizar información de productos tecnológicos, manteniendo la integridad del inventario frente a condiciones de alta concurrencia transaccional (ejemplo: compras simultáneas).

## Alcance
- **Catálogo Paginado:** Interfaz de lectura de productos (nombre, descripción, precios).
- **Gestión Administrativa:** Capacidades CRUD completas e interactivas sobre el catálogo.
- **Micro-Operaciones de Inventario:** Modificación segura de unidades de stock, tanto en inyecciones como en retiros de mercadería, asegurando consistencia de datos usando mecanismos transaccionales transaccionales (Pessimistic Locking).
