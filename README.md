# Del cursor al árbol

Felicitación de Navidad interactiva en 3D para el equipo de DigiTech, Granada.

Miles de partículas de luz sobre un lago helado recuerdan los mejores momentos de la clase y acaban formando un árbol. Al final hay una carta.

- **Espera** y las escenas pasan solas. Los rombos permiten volver a cualquiera.
- **Arrastra** para girar la escena.
- **Toca** para agitar las partículas.
- **Escucha** «Noche de paz» en una caja de música. Empieza al abrir la felicitación y se puede quitar.

## Tecnologías

React, Three.js, shaders GLSL, Web Audio y CSS Modules, con Vite. Pruebas con Vitest y Testing Library. Despliegue con GitHub Actions y GitHub Pages.

No usa imágenes, modelos 3D ni archivos de audio: todo se genera con código.

## Puesta en marcha

Necesitas Node.js 24 (versión LTS, 24.15 o superior).

```bash
npm install
npm run dev
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Abre el proyecto en local |
| `npm run lint` | Revisa el código con ESLint |
| `npm test` | Ejecuta las pruebas |
| `npm run build` | Genera la versión de producción |

## Arquitectura

```text
src/
├── pages/          Une estado, contenido y componentes
├── components/     Interfaz, organizada con Atomic Design
│   ├── templates/  Distribución de la pantalla
│   ├── organisms/  Escena, inicio, historia y carta
│   ├── molecules/  Panel, mensaje y navegación
│   └── atoms/      Botón e indicador de escena
├── hooks/          Lógica con estado y conexión con el 3D
├── scene/          Mundo 3D, sin React
│   ├── shapes/     Posición de las partículas en cada figura
│   └── shaders/    Código que se ejecuta en la tarjeta gráfica
├── audio/          Caja de música
├── data/           Textos, carta y melodía
├── styles/         Variables de diseño y estilos globales
└── test/           Pruebas
```

La interfaz no sabe cómo se dibuja la escena: solo le pide que muestre una figura, gire o se agite.

Los textos se cambian en `src/data/story.js` y `src/data/letter.js`.

## Accesibilidad

- Los controles se pueden usar con el teclado.
- Los mensajes se anuncian a los lectores de pantalla.
- Si el sistema pide reducir el movimiento, la escena se queda quieta y solo cambian los mensajes.
- Sin WebGL, la historia y la carta se pueden leer igualmente.

## Autora

Marisa Ruiz · [@mry-rt](https://github.com/mry-rt)
