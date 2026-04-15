# Frontend (Fresh.js)

Se estableció una capa cliente puramente estructurada en el ecosistema **Deno Fresh** dentro de la sub-carpeta aislada `/frontend`.

## Estructura Fresh.js
El uso del framework "Zero JS by Default" se basa en enrutadores por archivos:
- Entornos "Server Side" nativos en `routes/`. El cliente recibe en `index.tsx` el esqueleto HTML puro logrando ventajas extremas de Time to Interactive (TTI) y SEO.
- Entornos híbridos interactivos conocidos como **Islands** en `islands/`. Donde un subconjunto específico de componentes y librerías de JS es hidratado en paralelo.

## Componentes UI
El sistema interactúa visualmente con dos componentes principales dentro de los *Islands*:
1. **`ProductBoard.tsx` (Panel Administrativo)**: Componente que alberga tanto el formulario inter-conectado en directo (`handleCreate`) como el ruteo interno de los elementos precargados al abrir la web.
2. **`StockManager.tsx` (Botones interactivos +/-)**: Botones asíncronos y desacoplados atados a la ID virtual de un producto en específico.

## Consumo API y Manejo de Estado (Signals)
La inyección de estado atómico e interactivo del lado cliente ocurre con **Preact Signals**. Es superior al de un DOM nativo por reaccionar solo su elemento modificado.

### Comportamiento Híbrido: Optimistic Updating UI
La actualización del frontend ante una recarga o compra funciona asíncronamente:
- Apenas el usuario restringe unidades o clickea, el Frontend y Visual de Fresh.js infiere que la modificación va a tener éxito al 100%, actualizando artificialmente y en ese instante el signal local.
- Se hace correr asíncronamente a través del archivo cliente `api.ts` el llamado real a nuestro Backend de Laravel mediante método JS Nativo (*fetch Promise*).
- Si dicho cambio choca contra validación (o se agotaron las existencias antes y el servidor arroja error `422`), Fresh atrapa la promesa, retrocediendo al estado signal anterior con un error en texto rojo (Revirtiendo silenciosamente la visual y el error transitorio).
