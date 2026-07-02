# Práctica 4 - Pruebas de Rendimiento con Apache JMeter

## Materia

INF780 - Verificación y Validación de Software

## Autor

Nombre: ______________________

Carrera: Ingeniería Informática

Universidad Autónoma Tomás Frías

---

# Descripción

Este proyecto corresponde a la Práctica 4 de la asignatura INF780, cuyo objetivo es realizar pruebas de rendimiento sobre una API REST utilizando Apache JMeter.

Se desarrollan los siguientes escenarios:

- Smoke Test
- Prueba de Carga (Load Test)
- Prueba de Estrés (Stress Test)
- Prueba de Picos (Spike Test)

Las pruebas permiten medir el comportamiento de la API bajo diferentes niveles de concurrencia y obtener métricas como:

- Throughput
- Tiempo promedio de respuesta
- Percentil 90
- Percentil 95
- Latencia
- Porcentaje de errores

---

# Requisitos

## Software

- Node.js 20 o superior
- NestJS
- PostgreSQL
- Java 17 o superior
- Apache JMeter 5.6.x
- Git

---

# Clonar el proyecto

```bash
git clone https://github.com/USUARIO/NOMBRE_REPOSITORIO.git
```

Entrar al proyecto

```bash
cd movies-api
```

---

# Instalar dependencias

```bash
npm install
```

---

# Configurar la Base de Datos

Editar el archivo

```
.env
```

Ejemplo

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=movies
```

---

# Ejecutar la API

Modo desarrollo

```bash
npm run start:dev
```

La API estará disponible en

```
http://localhost:3000
```

Verificar el endpoint

```
GET http://localhost:3000/movies
```

---

# Ejecutar Apache JMeter

Ingresar a la carpeta

```
apache-jmeter/bin
```

Windows

```bash
jmeter.bat
```

Linux

```bash
./jmeter
```

---

# Planes de prueba

Los planes se encuentran en la carpeta

```
jmeter/
```

Contiene

```
smoke.jmx
carga.jmx
estres.jmx
picos.jmx
```

---

# Smoke Test

Objetivo

Verificar que la API responde correctamente.

Configuración

- Usuarios: 1
- Ramp-Up: 1 segundo
- Loops: 5

Endpoint

```
GET /movies
```

Guardar resultados

```
smoke.jtl
```

---

# Prueba de Carga

Configuración

- Usuarios: 50
- Ramp-Up: 30 segundos
- Loops: 10

Endpoints

```
GET /movies

GET /movies/{id}

POST /movies
```

Timer

```
Constant Timer

300 ms
```

Guardar

```
carga.jtl
```

---

# Prueba de Estrés

Configuraciones ejecutadas

```
100 usuarios

200 usuarios

400 usuarios
```

Objetivo

Encontrar el punto de saturación de la API.

Guardar

```
estres.jtl
```

---

# Prueba de Picos

Configuración

```
Usuarios

200

Ramp-Up

5 segundos
```

Assertions

- Response Assertion
- Duration Assertion (800 ms)

Guardar

```
picos.jtl
```

---

# Ejecución en modo No-GUI

## Smoke Test

```bash
jmeter -n -t jmeter/smoke.jmx -l resultados/smoke.jtl -e -o reportes/smoke
```

## Prueba de Carga

```bash
jmeter -n -t jmeter/carga.jmx -l resultados/carga.jtl -e -o reportes/carga
```

## Prueba de Estrés

```bash
jmeter -n -t jmeter/estres.jmx -l resultados/estres.jtl -e -o reportes/estres
```

## Prueba de Picos

```bash
jmeter -n -t jmeter/picos.jmx -l resultados/picos.jtl -e -o reportes/picos
```

---

# Reportes HTML

Cada ejecución genera un reporte HTML dentro de la carpeta

```
reportes/
```

Abrir el archivo

```
index.html
```

para visualizar

- Throughput
- Percentiles
- Response Times
- Error %
- Gráficos de rendimiento

---

# Estructura del Proyecto

```
movies-api
│
├── jmeter
│   ├── smoke.jmx
│   ├── carga.jmx
│   ├── estres.jmx
│   └── picos.jmx
│
├── resultados
│   ├── smoke.jtl
│   ├── carga.jtl
│   ├── estres.jtl
│   └── picos.jtl
│
├── reportes
│   ├── smoke
│   ├── carga
│   ├── estres
│   └── picos
│
├── informe
│   └── informe.pdf
│
└── README.md
```

---

# Métricas Analizadas

Durante las pruebas se registran las siguientes métricas:

- Throughput
- Average Response Time
- Median
- Percentil 90
- Percentil 95
- Percentil 99
- Latency
- Error %
- Tiempo mínimo
- Tiempo máximo

---

# Conclusiones

Las pruebas realizadas permiten identificar el comportamiento de la API bajo diferentes niveles de carga, determinar el punto de saturación y proponer mejoras para optimizar el rendimiento del sistema.

---

# Licencia

Uso exclusivamente académico.

Universidad Autónoma Tomás Frías

INF780 - Verificación y Validación de Software