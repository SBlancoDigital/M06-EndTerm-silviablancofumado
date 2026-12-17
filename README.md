# Market Lens — Silvia Blanco

## Descripción del proyecto

Market Lens es un catálogo de productos online hecho con **Next.js (App Router)**, **React**, **TypeScript** y **Tailwind CSS**. Los datos vienen de la API pública [DummyJSON](https://dummyjson.com).

La app va dirigida a cualquier persona que quiera consultar un catálogo de productos y encontrar lo que busca rápidamente:

- Cualquier visitante puede **ver el catálogo**, **buscar productos por nombre**, **filtrar por categoría y por precio** (mínimo y máximo) y **ver el detalle** de cada producto.
- Un usuario que **ha iniciado sesión** puede además **editar** (título, precio y descripción) y **eliminar** productos desde la página de detalle.

> Nota: DummyJSON **simula** las operaciones de escritura (PUT y DELETE). La API responde correctamente, pero los cambios no se guardan de verdad. Por eso, al recargar, los productos vuelven a mostrar sus datos originales.

## Cómo ejecutar en local

### Requisitos

- Node.js versión `v24.21.0` 
- npm

### Instalación

```bash
git clone https://github.com/SBlancoDigital/M06-EndTerm-silviablancofumado.git
cd M06-EndTerm-silviablancofumado
npm install
```

### Variables de entorno

No hace falta crear ningún archivo `.env` ni configurar variables de entorno. La app usa directamente la API pública de DummyJSON (`https://dummyjson.com`), que no necesita clave.

### Arrancar en desarrollo

```bash
npm run dev
```

Después, abrir [http://localhost:3000](http://localhost:3000) en el navegador.

### Usuario de prueba

- Usuario: `emilys`
- Contraseña: `emilyspass`

### Comprobar la calidad del código

```bash
npm run lint
```

## Estructura y parte técnica

- **`app/page.tsx`** (Server Component): carga inicial de productos con `GET /products?limit=30` e **ISR** (`revalidate = 60`). Pasa los productos a `ProductListClient`.
- **`app/components/ProductListClient.tsx`** (Client Component):
  - `useState` para los productos, la búsqueda, la categoría, los precios, la carga y el error.
  - `useEffect` para buscar en la API (`/products/search?q=`) cada vez que cambia el texto de búsqueda.
  - `useMemo` para calcular la lista filtrada (categoría y precio) y la lista de categorías.
- **`app/products/[id]/page.tsx`** (Server Component): detalle de un producto (`GET /products/:id`).
- **`app/components/ProductActions.tsx`** (Client Component): solo se muestra si hay sesión. Edita el producto con `PUT /products/:id` y lo elimina con `DELETE /products/:id`, enviando el token (`Authorization: Bearer ...`). Tras editar muestra un mensaje con los datos actualizados; tras eliminar redirige a la lista `/`.
- **`app/context/AuthContext.tsx`**: autenticación con `useReducer` + `useContext`.
  - Acción `LOGIN_SUCCESS`: guarda el usuario y el token.
  - Acción `LOGOUT`: vuelve al estado inicial.
  - `AuthProvider` envuelve toda la app en `app/layout.tsx`.
- **`app/login/page.tsx`** (Client Component): formulario de login con `POST /auth/login`. Si el login es correcto, se dispara `LOGIN_SUCCESS` y se redirige a `/`.
- **`app/components/Header.tsx`**: muestra "Hola, nombre" y el botón "Cerrar sesión" (dispara `LOGOUT` y redirige a `/login`), o el enlace "Iniciar sesión" si no hay sesión.
- **Imágenes**: se usa `next/image`, con el dominio `cdn.dummyjson.com` autorizado en `next.config.ts` (`remotePatterns`), como en la sesión 04.

### Limitación conocida

La sesión se guarda en memoria (estado de React), así que **se pierde al recargar la página** (F5).

## Vídeo de demostración

Enlace al vídeo: [https://youtu.be/PgV8srwBROs](https://youtu.be/PgV8srwBROs)

## Uso de IA

- **Herramienta usada:** Claude (Anthropic).
- **Para qué la he usado:**
  - Como **tutor**: para que me explicara conceptos que no tenía claros (por ejemplo, `useEffect`, `useReducer` + `useContext`, Server vs Client Components y `next/image`).
  - Para **revisar mi código** y señalarme errores. En vez de darme la solución, me daba pistas y explicaciones para que los corrigiera yo hasta obtener el resultado correcto.
  - Para proponerme **clases de Tailwind** para los estilos, que después ajusté a mi gusto (colores, distribución de los filtros, etc.).
  - Para preparar el **borrador de este README**, que he revisado y adaptado.
  - Para preparar el **guion del vídeo** de demostración de manera que su duración no superara los 10 minutos y luego revisar que la explicación técnica que he dado en el video fuera correcta.
- **Cómo lo he revisado y adaptado:**
  - He escrito yo todo el código en mi proyecto, paso a paso.
  - He probado cada funcionalidad en el navegador (login correcto e incorrecto, búsqueda, filtros, estados de carga y error con la pestaña Red, editar y eliminar).
  - He pasado `npm run lint` hasta tener 0 problemas.
  - He comparado las soluciones con los ejemplos vistos en clase.
  - He cambiado las propuestas que no me gustaban o no encajaban con el enunciado.
