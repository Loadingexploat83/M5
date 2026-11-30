# M5

M5 · Pixel Perfect

## Cómo probarlo
    para probarlo primero debes iniciar el servidor con el comando: npm run dev
    una vez iniciado el servidor podras ver una descripción de los enemigos y powerups de mi videojuego "Dammit They Reached Space".


## Uso de IA
    Se a usado la IA en multiples ocasiones durante esta mision, sobre todo para corregir errores y resolver dudas.

    Prompts Clave:
        "¿Estoy intentando hacer un fondo transparente en mis tarjetas pero no parece que funcione el bg-gray-500/45"
        "como veo mi version de tailwind css"

## Autopsia

    Una decision critica que se tomo en el proyecto fue el hecho de que la IA queria que todo el landing estuviese en el App en vez de crear un componente entero para mis Articulos reutilizables, en vez de esto queria que lo tuviese en una subcomponente dentro de App.jsx, rechace esta opción para que sea un poco mas legible mi codigo y acabe con Articulo teniendo su propio componente en article.jsx