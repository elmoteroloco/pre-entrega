const API_URL = "https://fakestoreapi.com"

const main = async () => {
    try {
        const args = process.argv.slice(2)

        // uso de spread
        const [method, endpoint, ...data] = args

        if (!method || !endpoint) {
            console.error("Error: Faltan el método y/o el endpoint.")
            console.log("Es necesaria (por ejemplo) la siguiente sintaxis: GET products")
            return
        }

        const url = `${API_URL}/${endpoint}`

        // uso de fetch en switch
        switch (method.toUpperCase()) {
            //para Todos los Productos (npm run start GET products) o para Producto Específico por Id
            // (npm run start GET products/<productId>)
            case "GET": {
                if (endpoint.startsWith("products/")) {
                    const parts = endpoint.split("/")
                    const productId = parts[1]

                    if (parts.length !== 2 || isNaN(productId) || productId.trim() === "") {
                        console.error(
                            "Error: Formato de endpoint incorrecto. Debe ser 'products/<id>' y el ID debe ser un número.",
                        )
                        console.log("Ejemplo de uso: npm start GET products/1")
                        return
                    }
                }

                const response = await fetch(url)
                //Validación de errores de servidor mediante "!response" (respuestas correctas de códigos 200 al 299)
                if (!response.ok) {
                    throw new Error(`Error en la petición: ${response.statusText}`)
                }
                const result = await response.json()
                console.log("Respuesta del servidor:", result)
                break
            }

            //Crear Producto Nuevo (npm run start POST products <title> <price> <category>)
            case "POST": {
                //Validación para endpoint y argumentos de Producto Nuevo
                if (endpoint !== "products" || data.length < 3) {
                    console.error(
                        "Error: Para el método POST, el endpoint debe ser 'products' y son obligatorios los argumentos <title> <price> <category>.",
                    )
                    return
                }
                //destructuring para los datos del producto nuevo.
                const [title, price, category] = data

                const newProduct = {
                    title,
                    price: parseFloat(price),
                    category,
                    description: "lorem ipsum set",
                    image: "https://i.pravatar.cc",
                }

                const response = await fetch(url, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(newProduct),
                })

                if (!response.ok) {
                    throw new Error(`Error en la petición: ${response.statusText}`)
                }
                const result = await response.json()
                console.log(`Producto creado con éxito (simulación). ID: ${result.id}`)
                break
            }

            //Eliminar Producto Específico por Id (npm run start DELETE products/<productId>)
            case "DELETE": {
                const response = await fetch(url, {
                    method: "DELETE",
                })
                if (!response.ok) {
                    throw new Error(`Error en la petición: ${response.statusText}`)
                }
                const result = await response.json()
                console.log("Producto eliminado con éxito (simulación):", result)
                break
            }

            default:
                console.error(`Método '${method}' no soportado. Usa GET, POST o DELETE.`)
                break
        }
    } catch (error) {
        console.error("Ocurrió un error:", error.message)
    }
}

main()
