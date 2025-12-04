# Sistema de Gestión de Clases – Frontend

Interfaz web para  gestión de clases e inscripciones para un gimnasio. Utilizando Auth0 para autenticación y autorización segura mediante JWT y consumo del backend.

## Integrantes del equipo
Francisco Lugea


##  Requisitos para su ejecución
* Node.js
* npm o yarn
* Cuenta de Auth0 con una API configurada

## ⚙️ Variables de entorno
Crea un archivo `.env` en la raiz del archivo y colocar: 

```
VITE_API_URL=http://localhost:8080
VITE_AUTH0_DOMAIN=XXXXXX
VITE_AUTH0_CLIENT_ID=XXXXX
VITE_AUTH0_AUDIENCE= https://VITE_AUTH0_DOMAIN/api/v2/
VITE_CLAIM_ROLE=XXXXX
```

### Varaibles de entorno necesarias


* `VITE_AUTH0_DOMAIN=` Dominio de tu tenant de Auth0
* `VITE_AUTH0_CLIENT_ID=` Client ID de la aplicación configurada en Auth0
* `AUTH0_SECRET=` Client Secret de Auth0 (usado para validación interna)
* `VITE_AUTH0_AUDIENCE=` Identificador de la API configurada en Auth0
*  `VITE_CLAIM_ROLE=` Claim del JWT donde guardo los roles


## Instrucciones de instalación y ejecución

#### 1.Clonar repositorio
```bash
git clone https://github.com/franlugea/SistemasDistrubidos.git
```
#### 2.Configurar las variables de entorno
⚠️ Nunca subas tus credenciales directamente al repositorio.

#### 3.Instalar las dependencias
```bash
npm install
```
#### 4.Iniciar el servidor
```bash
npm run dev
```

#### 5.Abrir enlace
```bash
http://localhost:5173
```

## Build y ejecucion para produccion

* Compilar: `npm run build`
* Ejecutar: `npm start`


## 🛠 Tecnologías utilizadas
* React
* TypeScript
* Tailwind
* @auth0/auth0-react
* lucide-react

## Integracion con el Backend
* Asegurarse que `VITE_API_URL` del archivo `.env` apunte a la URL donde esta corriendo el Backend.
* En el Backend debe estar correctamente configurado el CORS para permitir las peticiones a la API.





