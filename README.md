# Mueblería Jota

Aplicación web **full-stack de e-commerce** desarrollada para Mueblería Hermanos Jota. El proyecto permite explorar un catálogo de muebles, consultar los detalles de cada producto, gestionar un carrito de compras, registrar usuarios, iniciar sesión y administrar el inventario mediante un sistema de autenticación y autorización basado en roles.

La aplicación utiliza una arquitectura cliente-servidor (**MERN Stack**), con un frontend desarrollado en React y una API REST desarrollada con Node.js y Express. La persistencia de datos se gestiona mediante MongoDB y Mongoose.

El proyecto se desarrolla de manera individual como parte de un proceso de aprendizaje y consolidación de conocimientos en desarrollo Full Stack.

---

## Tecnologías utilizadas

### Frontend

- **React** para la construcción de interfaces mediante componentes.
- **Vite** para el entorno de desarrollo y empaquetado de la aplicación.
- **React Router DOM** para la navegación entre páginas y protección de rutas.
- **Context API** para la gestión global del estado de autenticación y del carrito de compras.
- **JavaScript (ES6+)**, HTML5 y CSS3 para la lógica y presentación de la aplicación.

### Backend y base de datos

- **Node.js** como entorno de ejecución de JavaScript.
- **Express** para el desarrollo de la API REST.
- **MongoDB Atlas** como base de datos NoSQL.
- **Mongoose** para el modelado de datos y la interacción con MongoDB.
- **JSON Web Tokens (JWT)** para la autenticación y protección de rutas.
- **bcryptjs** para el cifrado de contraseñas.
- **dotenv** para la gestión de variables de entorno.
- **CORS** para configurar el acceso a la API desde el frontend.

### Despliegue y control de versiones

- **Vercel** para el hosting del frontend.
- **Render** para el despliegue del backend.
- **Git y GitHub** para el control de versiones.

---

## Arquitectura

La aplicación está organizada en dos partes principales: el cliente (frontend) y el servidor (backend), que se comunican mediante solicitudes HTTP a través de una API REST.

```text
┌──────────────────────────┐       ┌──────────────────────────────┐
│ client/                  │       │ backend/                     │
│ React + Vite             │       │ Node.js + Express            │
│                          │ HTTP  │                              │
│ Inicio                   |       |                              |
| Catálogo                 ◀──────▶ API REST                     │
│ Detalle de productos     │       │ Rutas de productos           │
│ Carrito                  │       │ Modelos con Mongoose         │
│ Administración           │       │ MongoDB                      │
│ Formulario de contacto   │       │                              │
└──────────────────────────┘       └──────────────────────────────┘
```

**Responsabilidades principales:**

**Frontend:** renderiza la interfaz de la tienda, gestiona la navegación, administra los estados globales de autenticación y carrito, y realiza las solicitudes HTTP al backend.

**Backend:** expone los endpoints de la API REST, procesa las solicitudes, valida los datos, aplica las reglas de autenticación y autorización y se comunica con MongoDB mediante Mongoose.

**Base de datos:** almacena la información persistente de los productos, usuarios y pedidos.

---

## Funcionalidades

### Tienda

- Visualización del catálogo de productos.
- Búsqueda y filtrado de productos.
- Visualización de productos destacados.
- Página de detalle de cada producto.
- Carrito de compras con modificación de cantidades.
- Contador dinámico de productos en el carrito.

### Autenticación y usuarios

- Registro de nuevos usuarios.
- Inicio y cierre de sesión.
- Autenticación mediante JSON Web Tokens (JWT).
- Persistencia de sesión.
- Protección de rutas privadas.
- Diferenciación de permisos según el rol del usuario (`user` / `admin`).
- Visualización del perfil del usuario autenticado.

### Administración de productos

Sistema de gestión de inventario que permite realizar operaciones CRUD:

- **Alta:** creación de nuevos productos.
- **Consulta:** visualización y selección de productos existentes.
- **Edición:** modificación de los datos de un producto.
- **Eliminación:** eliminación de productos.
- **Persistencia:** almacenamiento de los cambios en MongoDB.

Las operaciones administrativas están protegidas mediante autenticación JWT y autorización por roles.

### Pedidos y compras

Funcionalidades de gestión de compras previstas para completar el circuito de e-commerce:

- Finalización de compra para usuarios autenticados.
- Registro de pedidos en MongoDB.
- Asociación de cada pedido con el usuario que lo realizó.
- Consulta del historial de pedidos personales.

### Contacto

Formulario de contacto para que los visitantes puedan enviar consultas a la mueblería, con validación de los datos ingresados y procesamiento de los mensajes.

---

## Estructura del proyecto

```text
muebleria-jota/
│
├── backend/
│   ├── models/              # Modelos de Mongoose
│   ├── routes/              # Rutas de la API REST
│   ├── controllers/         # Lógica de los endpoints
│   ├── middlewares/         # Autenticación y autorización
│   ├── .env.example         # Ejemplo de variables de entorno
│   ├── package.json
│   └── server.js            # Punto de entrada del servidor
│
├── client/
│   ├── public/              # Recursos estáticos
│   ├── src/
│   │   ├── components/      # Componentes reutilizables
│   │   ├── pages/           # Páginas de la aplicación
│   │   ├── context/         # Contextos globales
│   │   ├── styles/          # Hojas de estilos
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

*La estructura representa la organización general del proyecto; los archivos y directorios concretos pueden variar según la implementación.*

---

## Requisitos

Para ejecutar el proyecto localmente se necesita:

- **Node.js** y npm.
- **Git** para clonar el repositorio.
- Una instancia de **MongoDB Atlas** o MongoDB local.
- Un navegador web actualizado.

Verificar las instalaciones:

```bash
node -v
npm -v
git --version
```

---

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/llanquinfranco/muebleria-jota.git

cd muebleria-jota
```

Instalar las dependencias del backend:

```bash
cd backend
npm install
```

Instalar las dependencias del frontend:

```bash
cd ../client
npm install
```

---

## Ejecución en simultáneo

Para ejecutar la aplicación se necesitan dos terminales abiertas al mismo tiempo.

**Terminal 1 — Backend:**

```bash
cd backend
npm run dev
```

El servidor queda disponible en `http://localhost:5000`, siempre que no se configure otro puerto.

**Terminal 2 — Frontend:**

```bash
cd client
npm run dev
```

Vite inicia el servidor de desarrollo del frontend. La dirección local dependerá de la configuración de `vite.config.js`.

Una vez iniciados ambos servicios, se puede acceder a la aplicación desde el navegador.

---

## API REST

La API permite consultar y administrar productos, gestionar usuarios y procesar operaciones relacionadas con los pedidos.

Las rutas protegidas requieren un token JWT enviado mediante el encabezado HTTP:

```http
Authorization: Bearer <token>
```

### Endpoints principales

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| `GET` | `/api/productos` | Público | Obtiene el catálogo de productos. |
| `GET` | `/api/productos/:id` | Público | Obtiene un producto por su identificador. |
| `POST` | `/api/productos` | Admin | Crea un producto. |
| `PUT` | `/api/productos/:id` | Admin | Actualiza un producto. |
| `DELETE` | `/api/productos/:id` | Admin | Elimina un producto. |
| `POST` | `/api/usuarios/register` | Público | Registra un usuario. |
| `POST` | `/api/usuarios/login` | Público | Autentica un usuario y devuelve el JWT. |
| `GET` | `/api/usuarios/profile` | Token | Obtiene el perfil del usuario autenticado. |
| `POST` | `/api/orders` | Token | Registra un pedido asociado al usuario autenticado. |
| `GET` | `/api/orders/my` | Token | Obtiene el historial de pedidos del usuario. |
| `POST` | `/api/messages` | Público | Recibe un mensaje de contacto. |

Las operaciones administrativas requieren tanto un token válido como permisos de administrador.

Las respuestas de la API utilizan formato JSON y códigos de estado HTTP para indicar el resultado de cada operación.

---

## Modelos de datos

La persistencia se gestiona mediante MongoDB y Mongoose.

### Producto

Representa los muebles disponibles en el catálogo.

| Campo | Tipo | Descripción |
|---|---|---|
| `_id` | ObjectId | Identificador único. |
| `nombre` | String | Nombre del producto. |
| `categoria` | String | Categoría del producto. |
| `precio` | Number | Precio del producto. |
| `imagenURL` | String | Dirección de la imagen. |
| `descripcion` | String | Descripción comercial. |
| `detalles` | Object | Información técnica. |
| `stock` | Number | Cantidad disponible. |
| `destacado` | Boolean | Indica si aparece entre los destacados. |

### Usuario

Representa a los usuarios registrados en la aplicación. Incluye información de autenticación y autorización.

Los datos contemplan nombre, correo electrónico, contraseña protegida mediante hash y rol del usuario.

### Pedido

Representa una compra realizada por un usuario autenticado. Contempla la asociación con el usuario, los productos incluidos y la información necesaria para registrar la operación.

---

## Variables de entorno

La aplicación utiliza variables de entorno para configurar la conexión entre frontend, backend y MongoDB.

### Backend

Crear un archivo `.env` dentro de `backend/`, tomando como referencia `backend/.env.example`.

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=tu_uri_de_mongodb
CLIENT_URL=http://localhost:3000
JWT_SECRET=tu_clave_secreta_jwt
```

| Variable | Descripción |
|---|---|
| `PORT` | Puerto en el que se ejecuta el servidor. |
| `NODE_ENV` | Entorno de ejecución (`development` o `production`). |
| `MONGODB_URI` | Cadena de conexión a MongoDB. |
| `CLIENT_URL` | URL del frontend autorizada mediante CORS. |
| `JWT_SECRET` | Clave secreta utilizada para firmar y verificar tokens JWT. |

### Frontend

Crear un archivo `.env` dentro de `client/`, tomando como referencia `client/.env.example`.

```env
VITE_API_URL=http://localhost:5000
```

| Variable | Descripción |
|---|---|
| `VITE_API_URL` | URL base de la API que consume el frontend. |

**Importante:** los archivos `.env` contienen información sensible y no deben subirse al repositorio. En producción, las variables se configuran desde el panel de cada proveedor de hosting.

---

## Despliegue (Deploy)

La aplicación está preparada para desplegarse mediante dos servicios independientes.

### Frontend — Vercel

- **Directorio raíz:** `client`.
- **Framework:** Vite.
- **Comando de instalación:** `npm install`.
- **Comando de compilación:** `npm run build`.
- **Directorio de salida:** `dist`.
- **Variable de entorno:** `VITE_API_URL`, con la URL pública del backend.

### Backend — Render

- **Directorio raíz:** `backend`.
- **Comando de instalación:** `npm install`.
- **Comando de inicio:** `npm start`.

Variables de entorno necesarias:

- `NODE_ENV`
- `MONGODB_URI`
- `CLIENT_URL`
- `JWT_SECRET`

La variable `CLIENT_URL` debe contener el dominio público del frontend para permitir las solicitudes mediante CORS.

Después de modificar las variables de entorno del frontend en Vercel, es necesario generar un nuevo deployment para que Vite las incorpore durante la compilación.

---

## Repositorio

**GitHub:** https://github.com/llanquinfranco/muebleria-jota