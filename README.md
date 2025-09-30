# Pre-entrega

Script de Node.js que funciona como una interfaz de línea de comandos (CLI) para interactuar con [Fake Store API](https://fakestoreapi.com).
Te permite obtener, crear y eliminar productos directamente desde el terminal.

## Modo de Uso

El script se ejecuta a través de npm. La sintaxis básica para interactuar con la API es la siguiente:

```zsh
npm start <METODO> <ENDPOINT> [ARGUMENTOS...]
```


### Casos de ejemplo:

#### 1. Obtener todos los productos (GET)

Para traer la lista completa de productos.

```zsh
npm run start GET products
```

#### 2. Obtener un producto específico por su ID (GET)

Para ver los detalles de un solo producto, pasale su ID en el endpoint.

```zsh
npm run start GET products/1
```

#### 3. Crear un nuevo producto (POST)

Para agregar un producto nuevo. Es obligatorio pasar el título, el precio y la categoría como argumentos.

```zsh
npm run start POST products "Nombre del artículo" 2999.99 "Categoría a la que pertenece"
```

#### 4. Eliminar un producto por su ID (DELETE)

Para simular la eliminación de un producto.

```zsh
npm run start DELETE products/6
```


## Constraints de la consigna y otros elementos aplicados

Este proyecto, aunque simple, implementa varias buenas prácticas y características modernas de JavaScript.

### Validaciones

1.  **Argumentos básicos**: Se verifica que siempre se ingresen un `METODO` y un `ENDPOINT`. Si falta alguno, el programa te avisará cómo usarlo correctamente.
2.  **Argumentos para POST**: Al usar el método `POST`, se valida específicamente que el endpoint sea `products` y que se incluyan 3 argumentos obligatorios (`title`, `price`, `category`) donde `price` está restringido a un número con dos decimales.
3.  **Errores del Servidor (`!response.ok`)**: Después de cada llamada `fetch`, se comprueba la propiedad `response.ok`. Esta propiedad es un booleano que resulta `true` si el "código de estado HTTP" de la respuesta es exitoso (rango 200-299). Si el servidor devuelve un error (ej: 404 o 500), `.ok` será `false`, permitiendo capturar el error antes de tratar de procesar una respuesta inválida.


### Centralización de la API URL

La URL base de la API (`https://fakestoreapi.com`) está definida en una constante `API_URL` al principio del archivo para facilitar el mantenimiento.


### Elementos JavaScript

-   **Spread Operator (`...`)**: Para capturar los argumentos que vienen después del método y el endpoint en un solo **array** (`...data`).
-   **Fetch API**: Para todas las comunicaciones con el servidor (pedidos GET, POST, DELETE) se utiliza `fetch`, el estándar moderno en JavaScript para hacer peticiones de red.
-   **Switch**: La lógica principal se organiza con una sentencia `switch` que deriva la ejecución al bloque de código correspondiente según el `METODO` (GET, POST, etc.) que se haya ingresado.
-   **Destructuring**: Se utiliza para extraer de forma limpia y legible los valores del array de argumentos. Por ejemplo: `const [title, price, category] = data`.
