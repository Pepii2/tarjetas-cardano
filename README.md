# Tarjetas Cardano

[Explorar la galaxia de Programmable Budgets](https://tarjetas-cardano.netlify.app/)

La carpeta [vault](vault) contiene la bóveda de Obsidian. Abrila como bóveda y empezá por [Programmable Budgets](vault/00%20-%20Programmable%20Budgets.md). Las notas describen una propuesta de hackatón. Los importes y los resultados previstos son ejemplos.

## Lector web

Seleccioná un nodo para abrir su nota en una pestaña. Arrastrá el fondo para mover el grafo y usá la rueda para acercarte. Ctrl K busca en el texto. Los favoritos quedan en el navegador.

El generador usa Marked para procesar Markdown y resuelve los enlaces de Obsidian. Presenta el Canvas como un índice de enlaces y el tablero como una tabla de tareas calculada a partir de las propiedades. Conserva los archivos nativos en la bóveda. El bloque Mermaid se puede leer como código en la web.

## Generar y revisar

Con Node.js 24, desde la raíz del repositorio, ejecutá estos comandos en orden.

```sh
npm ci --ignore-scripts
npm run build
npm test
```

El resultado está en `dist/`. Las pruebas verifican los enlaces, el acceso a todos los nodos y el tablero. Serví esa carpeta en la raíz de un servidor HTTP para probar el sitio.

## Actualizar el sitio

Editá la copia de `vault/` de este repositorio. La bóveda de origen del otro chat es independiente. Revisá el contenido antes de publicarlo. La web es pública y el índice contiene las notas completas. El encabezado `noindex` solo solicita que los buscadores no la indexen.

La validación es local y la publicación en Netlify es manual. Para actualizar [tarjetas-cardano](https://app.netlify.com/projects/tarjetas-cardano/deploys), publicá únicamente `dist/` después de generar y probar la web.

Los iconos provienen de [Lucide](web/lucide-license.txt).
