import { readFileSync } from 'fs';

// Importar el contenido del archivo y ejecutar
const mainContent = readFileSync('./src/main.ts', 'utf-8');

// Crear un contexto con la función
const context = {};
new Function('console', mainContent).call(context, console);

// Después de que se defina la función, la probamos
