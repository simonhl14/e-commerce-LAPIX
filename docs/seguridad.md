# Seguridad y Sanidad Ciberespacial

El e-Commerce cuenta nativamente con blindaje estructural de capa 2/3 al delegarse bajo los últimos estándares Laravel modernos.

## Validaciones estrictas en la Frontera API (FormRequests)
Se utilizan implementaciones abstractas y enrutadas `FormRequest` las cuales obligan e inspeccionan todas las transacciones sin excepciones. 
- Los *Inputs Indebidos* son suprimidos e interceptados proactivamente antes de que inyecten vulnerabilidad `Mass-Assignment`. 
- Caso de uso real del Sistema: En el backend, al mandar una operación inofensiva al Stock, si un atacante inserta dentro de su subida variables camufladas (`{ stock_change: 1, set_price: "Gratis"}`) el filtro por definición lo denegará forzadamente regresando estatus código Error HTTP por validación fallida ante el cliente.

## Seguridad Nativa en Bases de Datos
- **Prevención de XSS y SQL Injection:** Ambas mitigaciones de inyección están cubiertas en su máxima expresión al aprovecharse el blindador `PDO Parameters Binding`. Laravel de forma pasiva blinda automáticamente el Backend parametrizando cada query y previniendo que cualquier script o texto salte la valla de consulta de la query cruda de MySQL/María.
- Además el Frontend, al manejar la renderización de las variables a través de bibliotecas virtuales Preact se exime e inmuniza al DOM de los scripts cruzados maliciosos en textos en pantalla.

## Omitir Trazas Internas al Exterior (Server Failure Handling)
Una falla central configurativa se basa en ignorar el Handler nativo. 
Si dentro de tu lógica ocurre una caída bruta o falta una columna y alguien activa las alertas de fallos —el controlador de Excepciones del Bootstrap enruta las respuestas automáticamente devolviendo el genérico error HTTP de caída: "Internal Server Error 500" o los "400".
Bajo ninguna vía tu API de producción escupirá los *Tracing Stacks* en pantalla ni los datos en el que reside en tu BD o el servidor, lo cual previene robos visuales por inspección sobre los endpoints de internet que abriste al exterior.
