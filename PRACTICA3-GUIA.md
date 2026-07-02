# INF780 — Práctica Nro. 3: Pruebas avanzadas de API con Postman
### Versión explicada para principiantes

> Este documento está escrito para que lo entienda alguien que **nunca** ha usado
> una API ni Postman. Si ya sabes el tema, salta directo a la sección "Parte 1".
> Si estás perdido, lee primero "Conceptos básicos".

---

## 0. ¿Qué estoy haciendo exactamente?

Tienes un programa (la "API") que guarda y maneja películas. Tu trabajo en esta
práctica **no es programar nada** (el código ya está hecho), sino **probar** que ese
programa funciona bien, usando una herramienta llamada **Postman**.

Probar significa: mandarle preguntas a la API y revisar automáticamente que las
respuestas sean correctas. Eso es todo.

---

## 1. Conceptos básicos (léelos una vez y todo lo demás tendrá sentido)

**API**
: Es el programa que recibe pedidos y responde. La nuestra maneja películas: la puedes
usar para crear, ver, modificar o borrar películas. Vive en una dirección de internet
local: `http://localhost:3000`.

**Endpoint (punto de acceso)**
: Es una "puerta" específica de la API. Por ejemplo `/movies` es la puerta para todo lo
relacionado con películas. `/movies/5` es la puerta de la película número 5.

**Request (petición)**
: Es un mensaje que tú le mandas a la API. Tiene tres cosas: un **método** (qué quieres
hacer), una **URL** (a qué puerta), y a veces un **body** (los datos que mandas).

**Los 4 métodos (esto es clave, memorízalo):**

| Método | Qué significa | Ejemplo en la vida real |
|--------|---------------|--------------------------|
| **GET** | **Ver / consultar** datos (no cambia nada) | "Muéstrame las películas" |
| **POST** | **Crear** algo nuevo | "Agrega esta película nueva" |
| **PATCH** | **Actualizar / modificar** algo que ya existe | "Cambia el título de esta película" |
| **DELETE** | **Borrar** algo que ya existe | "Elimina esta película" |

> 🔑 **Tu duda sobre "actualizar":** cuando te pidan **actualizar** una película,
> el método es **PATCH**. Lo que cambias son **dos cosas**:
> 1. La **URL**, que debe llevar el ID de la película a modificar: `/movies/{{idA}}`
> 2. El **body**, donde escribes solo los campos nuevos. Ejemplo: si quieres cambiarle
>    el título y la nota, el body es `{ "title": "Nuevo título", "rating": 9.5 }`.
>    Los campos que no pongas se quedan como estaban.

**Query parameter (parámetro de consulta)**
: Es un filtro que agregas al final de la URL después de un `?`. Sirve para pedir solo
una parte de los datos. Ejemplo: `/movies?genre=sci-fi` significa "dame solo las
películas de género ciencia ficción". Si pones varios, los separas con `&`:
`/movies?genre=sci-fi&year=2010`.

**Body (cuerpo)**
: Son los datos que mandas cuando creas o actualizas algo. Se escriben en formato
**JSON** (texto entre llaves `{ }` con pares "campo": valor). Ejemplo:
`{ "title": "Inception", "year": 2010 }`. Solo los métodos POST y PATCH llevan body.
GET y DELETE normalmente no.

**Status code (código de estado)**
: Es un número que la API devuelve para decir cómo le fue al pedido. Los que verás:

| Código | Significa | Cuándo aparece |
|--------|-----------|----------------|
| **200** | OK, todo bien | Al consultar, actualizar o borrar con éxito |
| **201** | Creado con éxito | Al crear algo nuevo con POST |
| **404** | No encontrado | Pides algo que no existe (ej. una película ya borrada) |
| **422** | Datos inválidos | Mandas algo que la API no acepta (ej. un género que no existe) |

**Test / aserción**
: Es la regla automática que revisa si la respuesta fue correcta. Tú escribes algo como
"el código debe ser 200" y Postman lo verifica solo. Si se cumple, sale **verde**; si
no, sale **rojo**. Los tests se escriben en la pestaña **"Scripts" → "Post-response"**
(en Postman nuevo) o **"Tests"** (en Postman viejo).

**Variable de colección**
: Es un dato guardado que puedes reutilizar. La más importante es `baseUrl`, que guarda
`http://localhost:3000` para no escribirla cada vez (la usas como `{{baseUrl}}`).
También usarás `idA` e `idB` para recordar el número de las películas que creaste.

---

## 2. Cómo prender la API

Necesitas tener PostgreSQL corriendo y Node.js instalado. Luego, en la terminal:

```bash
cd "d:\INF_780\primer parcial\INF780-MoviesApi"
npm run start:dev
```

Cuando veas un mensaje de que la app arrancó, la API ya está despierta en
`http://localhost:3000`. **Deja esa terminal abierta** todo el tiempo. Si la cierras,
la API se apaga y todos tus tests fallarán.

También puedes abrir `http://localhost:3000/api` en el navegador para ver Swagger, que
es la documentación visual de la API.

---

## 3. Cómo moverte en Postman (dónde se hace cada cosa)

| Quiero... | Dónde se hace |
|-----------|---------------|
| Crear la "carpeta grande" de mi trabajo | Botón **"New" → Collection** (barra izquierda) |
| Guardar la variable `baseUrl` | Clic en el nombre de la colección → pestaña **"Variables"** |
| Crear sub-carpetas (00, 01, 02) | Clic derecho en la colección → **"Add folder"** |
| Crear una petición nueva | Clic derecho en una carpeta → **"Add request"** |
| Elegir el método (GET, POST...) | Menú desplegable a la izquierda de la barra de URL |
| Escribir la dirección | La barra blanca larga de arriba |
| Escribir los datos a enviar (body) | Pestaña **"Body" → "raw" → JSON** |
| Escribir las reglas de prueba | Pestaña **"Scripts" → "Post-response"** (o **"Tests"**) |
| Enviar el pedido | Botón azul **"Send"** |
| Ver si pasó | Pestaña **"Test Results"** abajo (verde = bien) |
| Correr una carpeta entera de golpe | Clic derecho en la carpeta → **"Run folder"** |

---

## 4. Lo que la API puede hacer

| Método | URL | Para qué sirve |
|--------|-----|----------------|
| POST | `/movies` | Crear una película |
| GET | `/movies` | Listar películas (se le pueden poner filtros) |
| GET | `/movies/:id` | Ver una película por su número |
| PATCH | `/movies/:id` | Modificar una película |
| DELETE | `/movies/:id` | Borrar una película |

**Filtros que acepta `GET /movies`:**

| Filtro | Qué hace |
|--------|----------|
| `genre` | Devuelve solo las del género exacto que pidas |
| `year` | Devuelve solo las del año exacto que pidas |
| `rating` | Devuelve las que tengan nota **mayor o igual** al valor |

**Géneros válidos** (cualquier otro da error 422):
`action`, `comedy`, `drama`, `horror`, `sci-fi`, `thriller`, `romance`, `documentary`, `animation`

---

## 5. Configuración inicial de la colección

1. Crea una colección llamada **"INF780 - Práctica 3 Movies API"**.
2. En su pestaña **Variables**, agrega: `baseUrl` con valor `http://localhost:3000`.
3. Crea tres carpetas dentro: **00 Carga de Datos**, **01 Filtrado Query Params**,
   **02 Flujo Encadenado**.

---

## 6. Carpeta "00 Carga de Datos" (ejecutar PRIMERO)

**¿Por qué?** Los filtros de la Parte 1 buscan películas en la base de datos. Si la
base está vacía, no encuentran nada y los tests fallan. Así que primero metemos 6
películas. Son 6 peticiones **POST** a `{{baseUrl}}/movies`, cada una con su body:

| Request | Body (va en Body → raw → JSON) |
|---------|--------------------------------|
| SEED-01 | `{"title":"Inception","director":"Christopher Nolan","genre":"sci-fi","year":2010,"rating":8.8}` |
| SEED-02 | `{"title":"Interstellar","director":"Christopher Nolan","genre":"sci-fi","year":2014,"rating":9.2}` |
| SEED-03 | `{"title":"Avatar","director":"James Cameron","genre":"sci-fi","year":2009,"rating":7.8}` |
| SEED-04 | `{"title":"The Pianist","director":"Roman Polanski","genre":"drama","year":2002,"rating":8.5}` |
| SEED-05 | `{"title":"Schindler's List","director":"Steven Spielberg","genre":"drama","year":1993,"rating":9.0}` |
| SEED-06 | `{"title":"Dune","director":"Denis Villeneuve","genre":"sci-fi","year":2010,"rating":8.0}` |

Test para cada una (revisa que se creó):
```javascript
pm.test("Status 201 - película creada", () => pm.response.to.have.status(201));
```

**Resultado:** quedan 3 películas `sci-fi` (2 son del año 2010), 2 `drama`, y 2 con nota ≥ 9.
Esto está pensado para que los filtros de abajo den resultados.

---

## 7. PARTE 1 — Filtrado por Query Params (7 casos)

> **Idea de toda la Parte 1:** no basta con que la API responda 200. Hay que revisar
> que **el contenido** sea correcto: que *todas* las películas devueltas cumplan el
> filtro. Para eso usamos `.every(...)`, que revisa la lista completa elemento por
> elemento. Si una sola película no cumple, el test falla.

Todas estas son peticiones **GET** (solo consultan, no cambian nada). Lo único que
cambia de una a otra es la URL (el filtro) y la regla de prueba.

### P1-01 — Filtrar por género válido
- **URL:** `GET {{baseUrl}}/movies?genre=sci-fi`
- **Qué probamos:** que devuelve 200 y que todas son sci-fi.
```javascript
pm.test("Status 200", () => pm.response.to.have.status(200));
pm.test("Es un array", () => pm.expect(pm.response.json()).to.be.an('array'));
pm.test("Todos son sci-fi", () => {
  const body = pm.response.json();
  pm.expect(body.every(m => m.genre === 'sci-fi')).to.be.true;
});
```

### P1-02 — Filtrar por otro género
- **URL:** `GET {{baseUrl}}/movies?genre=drama`
- **Qué cambia respecto a P1-01:** solo el género (drama en vez de sci-fi).
```javascript
pm.test("Status 200", () => pm.response.to.have.status(200));
pm.test("Es un array", () => pm.expect(pm.response.json()).to.be.an('array'));
pm.test("Todos son drama", () => {
  const body = pm.response.json();
  pm.expect(body.every(m => m.genre === 'drama')).to.be.true;
});
```

### P1-03 — Filtrar por año exacto
- **URL:** `GET {{baseUrl}}/movies?year=2010`
```javascript
pm.test("Status 200", () => pm.response.to.have.status(200));
pm.test("Todas del año 2010", () => {
  const body = pm.response.json();
  pm.expect(body.every(m => m.year === 2010)).to.be.true;
});
```

### P1-04 — Combinar dos filtros
- **URL:** `GET {{baseUrl}}/movies?genre=sci-fi&year=2010`
- **Qué probamos:** que cada película cumpla **ambas** condiciones a la vez (por eso el `&&`).
```javascript
pm.test("Status 200", () => pm.response.to.have.status(200));
pm.test("Cumplen genre y year simultáneamente", () => {
  const body = pm.response.json();
  pm.expect(body.every(m => m.genre === 'sci-fi' && m.year === 2010)).to.be.true;
});
```

### P1-05 — Género que no existe (esperamos un error)
- **URL:** `GET {{baseUrl}}/movies?genre=musical`
- **Por qué da 422:** `musical` no está en la lista de géneros válidos, así que la API
  lo rechaza antes de buscar. **Esto es lo correcto** (probamos que la API se defiende
  de datos malos).
```javascript
pm.test("Status 422 - género inválido", () => pm.response.to.have.status(422));
pm.test("Body tiene mensaje de error", () => {
  pm.expect(pm.response.json()).to.have.property('message');
});
```

### P1-06 — Año imposible (esperamos un error)
- **URL:** `GET {{baseUrl}}/movies?year=1800`
- **Por qué da 422:** el año mínimo permitido es 1888 (el cine no existía antes), así
  que 1800 se rechaza.
```javascript
pm.test("Status 422 - año fuera de rango", () => pm.response.to.have.status(422));
pm.test("Body tiene mensaje de error", () => {
  pm.expect(pm.response.json()).to.have.property('message');
});
```

### P1-07 — Filtrar por nota mínima
- **URL:** `GET {{baseUrl}}/movies?rating=9`
- **Qué probamos:** que todas tengan nota **9 o más**.
- **Por qué `parseFloat`:** la nota llega como texto desde la base de datos; `parseFloat`
  la convierte a número para poder compararla.
```javascript
pm.test("Status 200", () => pm.response.to.have.status(200));
pm.test("Es un array", () => pm.expect(pm.response.json()).to.be.an('array'));
pm.test("Todas con rating >= 9", () => {
  const body = pm.response.json();
  pm.expect(body.every(m => parseFloat(m.rating) >= 9.0)).to.be.true;
});
```

---

## 8. PARTE 2 — Flujo Encadenado (9 casos, EN ORDEN)

> **Idea de toda la Parte 2:** es una historia con principio y final. Creas dos
> películas (A y B), modificas A, la borras, compruebas que desapareció, y al final
> limpias borrando B. Cada paso depende del anterior, **por eso el orden es estricto**.
>
> **El truco de los IDs:** cuando creas una película, la API te devuelve un número (su
> `id`). Lo guardamos en una variable (`idA` o `idB`) para usarlo después. Así, cuando
> escribes `{{idA}}` en una URL, Postman pone solo el número correcto. **No copias
> nada a mano.**

### P2-01 — Crear película A
- **Método:** POST · **URL:** `{{baseUrl}}/movies`
- **Body:**
```json
{ "title": "Película Test A", "director": "Director A", "genre": "action", "year": 2020, "rating": 7.5, "synopsis": "Película de prueba A" }
```
- **Test:** revisa que se creó (201) y **guarda su id en `idA`**.
```javascript
pm.test("Status 201", () => pm.response.to.have.status(201));
const a = pm.response.json();
pm.collectionVariables.set("idA", a.id);   // <- guarda el id para usarlo después
pm.test("Devolvió id", () => pm.expect(a.id).to.exist);
```

### P2-02 — Crear película B
- **Método:** POST · **URL:** `{{baseUrl}}/movies`
- **Body:**
```json
{ "title": "Película Test B", "director": "Director B", "genre": "comedy", "year": 2021, "rating": 6.5 }
```
- **Test:** igual que P2-01 pero **guarda en `idB`**.
```javascript
pm.test("Status 201", () => pm.response.to.have.status(201));
const b = pm.response.json();
pm.collectionVariables.set("idB", b.id);
pm.test("Devolvió id", () => pm.expect(b.id).to.exist);
```

### P2-03 — Ver que A y B están en la lista
- **Método:** GET · **URL:** `{{baseUrl}}/movies`
```javascript
pm.test("Status 200", () => pm.response.to.have.status(200));
pm.test("Ambas películas presentes", () => {
  const ids = pm.response.json().map(m => m.id);
  pm.expect(ids).to.include(pm.collectionVariables.get("idA"));
  pm.expect(ids).to.include(pm.collectionVariables.get("idB"));
});
```

### P2-04 — Actualizar la película A  ← AQUÍ ES "ACTUALIZAR"
- **Método:** PATCH · **URL:** `{{baseUrl}}/movies/{{idA}}`
- **Qué cambiar si te piden modificar otra cosa:** los campos que pongas en el body.
  Aquí cambiamos el título y la nota. Si te pidieran cambiar el director, pondrías
  `{ "director": "Otro Nombre" }`. Solo se modifica lo que escribes; el resto queda igual.
- **Body:**
```json
{ "title": "Película A Actualizada", "rating": 9.5 }
```
- **Test:** revisa que la respuesta ya trae los valores nuevos.
```javascript
pm.test("Status 200", () => pm.response.to.have.status(200));
pm.test("Título actualizado", () => {
  pm.expect(pm.response.json().title).to.eql("Película A Actualizada");
});
pm.test("Rating actualizado", () => {
  pm.expect(parseFloat(pm.response.json().rating)).to.eql(9.5);
});
```

### P2-05 — Confirmar que el cambio se guardó de verdad
- **Método:** GET · **URL:** `{{baseUrl}}/movies/{{idA}}`
- **Por qué:** volvemos a pedir la película A para asegurarnos de que el cambio quedó
  guardado (no solo que la respuesta del PATCH lo dijera). A esto se le llama "persistencia".
```javascript
pm.test("Status 200", () => pm.response.to.have.status(200));
pm.test("Título persiste", () => {
  pm.expect(pm.response.json().title).to.eql("Película A Actualizada");
});
pm.test("Rating persiste", () => {
  pm.expect(parseFloat(pm.response.json().rating)).to.eql(9.5);
});
```

### P2-06 — Borrar la película A
- **Método:** DELETE · **URL:** `{{baseUrl}}/movies/{{idA}}`
```javascript
pm.test("Status 200", () => pm.response.to.have.status(200));
```

### P2-07 — Comprobar que A ya no existe
- **Método:** GET · **URL:** `{{baseUrl}}/movies/{{idA}}`
- **Por qué esperamos 404:** la borramos en el paso anterior, así que pedirla debe dar
  "no encontrado". Esto prueba que el borrado funcionó de verdad.
```javascript
pm.test("Status 404 - ya no existe", () => pm.response.to.have.status(404));
```

### P2-08 — B sigue, A ya no
- **Método:** GET · **URL:** `{{baseUrl}}/movies`
```javascript
pm.test("Status 200", () => pm.response.to.have.status(200));
pm.test("B presente, A ausente", () => {
  const ids = pm.response.json().map(m => m.id);
  pm.expect(ids).to.include(pm.collectionVariables.get("idB"));
  pm.expect(ids).to.not.include(pm.collectionVariables.get("idA"));
});
```

### P2-09 — Limpieza: borrar B
- **Método:** DELETE · **URL:** `{{baseUrl}}/movies/{{idB}}`
- **Por qué:** dejar la base como estaba al inicio, sin basura de la prueba.
```javascript
pm.test("Status 200 - limpieza completada", () => pm.response.to.have.status(200));
```

---

## 9. Cómo correr todo (para la demo presencial)

1. Asegúrate de que la API esté corriendo (`npm run start:dev`, terminal abierta).
2. Clic derecho en **00 Carga de Datos** → **Run folder** → Run. (6 POST en verde)
3. Clic derecho en **01 Filtrado Query Params** → **Run folder** → Run. (7 en verde)
4. Clic derecho en **02 Flujo Encadenado** → **Run folder** → Run. (9 en orden, en verde)

Si algo sale rojo: casi siempre es porque la base estaba vacía (corre la carpeta 00) o
la API se apagó (revisa la terminal). Para una demo limpia, arranca con la base vacía.

---

## 10. Preguntas que te harán en la defensa (con respuestas en simple)

**¿Dónde se implementó el filtrado?**
En el archivo `src/movies/movies.service.ts`, en el método `findAll()`. Ahí se arma la
consulta a la base con QueryBuilder: `genre` y `year` buscan coincidencia exacta (usan `=`)
y `rating` busca "mayor o igual" (usa `>=`). Los filtros se combinan con `andWhere`, o sea
se aplican todos juntos.

```typescript
if (query.genre)  qb.andWhere('movie.genre = :genre',  { genre: query.genre });   // exacto
if (query.year)   qb.andWhere('movie.year = :year',    { year: query.year });     // exacto
if (query.rating !== undefined)
                  qb.andWhere('movie.rating >= :rating',{ rating: query.rating }); // mayor o igual
```

**¿Por qué P1-05 y P1-06 dan 422 y no 200?**
Porque la API valida los datos antes de buscar. En `find-all-movies.dto.ts`, `@IsEnum(Genre)`
rechaza un género que no existe (musical) y `@Min(1888)` rechaza un año imposible (1800).
El `ValidationPipe` está configurado para devolver 422 en esos casos.

**¿Cómo comparten datos los pasos de la Parte 2?**
Con variables de colección. En P2-01 se guarda el id con `pm.collectionVariables.set("idA", a.id)`,
y desde P2-04 se reutiliza poniendo `{{idA}}` en la URL, que Postman reemplaza por el número real.

**¿Qué diferencia hay entre variable de colección y de entorno?**
La de **colección** (idA, idB) solo existe dentro de esta colección. La de **entorno** se
puede compartir entre varias colecciones (por ejemplo, `baseUrl` si manejaras varios proyectos).

**¿Por qué `.every()`?**
Porque revisa que **todos** los elementos de la lista cumplan la condición, no solo el
primero. Si una sola película no cumple el filtro, el test falla. Así la prueba es de verdad.

**¿Qué hace `parseFloat(m.rating)`?**
La nota llega como texto (string) desde PostgreSQL. `parseFloat` la convierte a número para
poder compararla correctamente (por ejemplo `>= 9.0`).

**Si me piden actualizar otra película o cambiar otro campo, ¿qué hago?**
Uso el método **PATCH**, pongo el id de esa película en la URL (`/movies/EL_ID`) y en el
**body** escribo solo los campos que quiero cambiar. Lo que no escriba se queda igual.

---

## 11. Resumen de variables

| Variable | Dónde se guarda | Dónde se usa |
|----------|-----------------|--------------|
| `baseUrl` | A mano, en la configuración de la colección | En todas las URLs |
| `idA` | En el test de P2-01 (automático) | URLs de P2-04, P2-05, P2-06, P2-07 |
| `idB` | En el test de P2-02 (automático) | URL de P2-09 |