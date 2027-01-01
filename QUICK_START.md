# Cinema Seat Booking System - Guía de Inicio Rápido

## 🚀 Comenzar en 5 Minutos

### 1. Instalar Dependencias
```bash
npm install
```

### 2. Ejecutar el Sistema
```bash
npm run console
```

¡Eso es! Verás un demo completo del sistema funcionando.

---

## 📋 Comandos Disponibles

| Comando | Descripción |
|---------|------------|
| `npm run start` | Inicia servidor de desarrollo (Vite) |
| `npm run dev` | Alias para `start` |
| `npm run console` | Ejecuta el sistema de reserva |
| `npm run typecheck` | Valida TypeScript sin ejecutar |
| `npm run build` | Compila para producción |
| `npm run preview` | Visualiza build de producción |

---

## 📚 Documentación Disponible

### Para Entender el Sistema Completo
- **[DOCUMENTATION.md](./DOCUMENTATION.md)** - Guía técnica completa con todas las funciones

### Para Aprender Matrices 2D
- **[MATRIX_GUIDE.md](./MATRIX_GUIDE.md)** - Tutorial profundo sobre la representación bidimensional
- **[MATRIX_EXAMPLES.md](./MATRIX_EXAMPLES.md)** - Ejemplos prácticos y casos de uso reales

### Para Pruebas y Validación
- **[TESTING_GUIDE.md](./TESTING_GUIDE.md)** - Casos de prueba y escenarios de uso

### Para Arquitectura del Sistema
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Diseño, patrones y decisiones de implementación

---

## 💻 Código Principal

El código completo está en: **[src/main.ts](./src/main.ts)**

### Estructura del Código

```typescript
// 1. TIPOS Y INTERFACES
type SeatStatus = "available" | "occupied";
interface Seat { row, column, status }
interface CinemaSeatBookingSystem { rows, columns, seats }

// 2. FUNCIONES DE MATRIZ 2D
initializeSeatsMatrix()          // Crea matriz
reserveSeatMatrix()              // Reserva asiento
countAvailableSeatsMatrix()      // Cuenta disponibles
findTwoAdjacentSeatsMatrix()     // Busca parejas
// ... y más

// 3. FUNCIONES DE ARRAY LINEAL
createCinemaHall()               // Crea sistema
reserveSeat()                    // Reserva asiento
countAvailableSeats()            // Cuenta disponibles
// ... y más

// 4. DEMO Y PRUEBAS
main()                           // Ejecuta el demo completo
```

---

## 🎯 Usar la Matriz 2D (Lo Más Importante)

### Crear una Matriz
```typescript
// Opción 1: Con bucles
const matrix = initializeSeatsMatrix(8, 10);

// Opción 2: Con Array.from (más conciso)
const matrix = initializeSeatsMatrixConcise(8, 10);
```

### Reservar un Asiento
```typescript
const success = reserveSeatMatrix(matrix, 3, 5);  // Fila 3, Asiento 5
if (success) {
  console.log("✅ Reservado");
} else {
  console.log("❌ No disponible o posición inválida");
}
```

### Consultar Disponibilidad
```typescript
const isAvailable = isSeatAvailableMatrix(matrix, 3, 5);
console.log(isAvailable ? "Disponible" : "Ocupado");
```

### Ver Estado de la Sala
```typescript
displaySeatsMatrix(matrix);
// Muestra visualización ASCII
//     1 2 3 4 5 6 7 8 910
// 1 | . . X . . . . . . . |
// 2 | . . . . . . . . . . |
// ... etc
```

### Contar Disponibles
```typescript
const available = countAvailableSeatsMatrix(matrix);
console.log(`Disponibles: ${available}/80`);
```

### Buscar Dos Asientos Contiguos
```typescript
const pair = findTwoAdjacentSeatsMatrix(matrix);
if (pair) {
  console.log(`Fila ${pair.row}, Asientos ${pair.columns[0]} y ${pair.columns[1]}`);
}
```

---

## 🔄 Flujo Típico de Uso

```typescript
// 1. Inicializar la sala
const cinema = initializeSeatsMatrix(8, 10);

// 2. Mostrar estado inicial
displaySeatsMatrix(cinema);  // Todos disponibles (80 puntos)

// 3. Hacer algunas reservas
reserveSeatMatrix(cinema, 1, 1);
reserveSeatMatrix(cinema, 1, 2);
reserveSeatMatrix(cinema, 2, 5);

// 4. Consultar información
if (isSeatAvailableMatrix(cinema, 3, 3)) {
  reserveSeatMatrix(cinema, 3, 3);
}

// 5. Ver estadísticas
const available = countAvailableSeatsMatrix(cinema);
console.log(`Disponibles: ${available}`);  // 77

// 6. Buscar opciones
const pair = findTwoAdjacentSeatsMatrix(cinema);
if (pair) {
  reserveSeatMatrix(cinema, pair.row, pair.columns[0]);
  reserveSeatMatrix(cinema, pair.row, pair.columns[1]);
}

// 7. Hacer reembolsos
releaseSeatMatrix(cinema, 1, 1);  // Volver a disponible

// 8. Ver estado final
displaySeatsMatrix(cinema);
```

---

## 🎓 Conceptos Clave

### Matriz Bidimensional
Una matriz 2D es un array de arrays:
```typescript
const matrix: SeatStatus[][] = [
  ["available", "occupied", ...],  // Fila 0
  ["available", "available", ...], // Fila 1
  ...
];

// Acceso: matrix[rowIndex][colIndex]
// Nota: índices son 0-based, pero el cine usa 1-based
```

### Conversión de Índices
El cine usa filas 1-8 y asientos 1-10, pero arrays usan 0-7 y 0-9:
```typescript
const userRow = 3;      // Lo que dice el usuario
const userCol = 5;      // Lo que dice el usuario

const rowIndex = userRow - 1;  // 2 (para el array)
const colIndex = userCol - 1;  // 4 (para el array)

const status = matrix[rowIndex][colIndex];
```

### Estados de Asiento
```typescript
type SeatStatus = "available" | "occupied";

// "available"  = Puede reservarse
// "occupied"   = Alguien ya lo reservó
```

---

## 🧪 Pruebas Rápidas

### Test 1: Crear y Visualizar
```typescript
const m = initializeSeatsMatrix();
displaySeatsMatrix(m);  // Ver matriz vacía
```

### Test 2: Reservar y Contar
```typescript
const m = initializeSeatsMatrix();
reserveSeatMatrix(m, 1, 1);
console.log(countAvailableSeatsMatrix(m));  // 79
```

### Test 3: Validaciones
```typescript
const m = initializeSeatsMatrix();
reserveSeatMatrix(m, 9, 1);      // ❌ Fila inválida
reserveSeatMatrix(m, 1, 1);      // ✅ OK
reserveSeatMatrix(m, 1, 1);      // ❌ Ya ocupado
```

### Test 4: Operaciones
```typescript
const m = initializeSeatsMatrix();
const pair = findTwoAdjacentSeatsMatrix(m);
if (pair) {
  reserveTwoAdjacentSeatsMatrix(m);
}
displaySeatsMatrix(m);  // Ver dos ocupados
```

---

## 📁 Estructura del Proyecto

```
reserva_asientos_cine/
├── src/
│   ├── main.ts              ← Código principal
│   ├── style.css            ← Estilos (opcional)
│   └── vite-env.d.ts        ← Tipos de Vite
├── public/                  ← Recursos estáticos
├── index.html               ← Shell HTML
├── package.json             ← Dependencias
├── tsconfig.json            ← Configuración TypeScript
├── vite.config.ts           ← Configuración Vite
│
├── DOCUMENTATION.md         ← Guía técnica completa
├── MATRIX_GUIDE.md          ← Tutorial de matrices 2D
├── MATRIX_EXAMPLES.md       ← Ejemplos prácticos
├── TESTING_GUIDE.md         ← Casos de prueba
├── ARCHITECTURE.md          ← Diseño del sistema
├── QUICK_START.md           ← Este archivo
└── README.md                ← Introducción (por defecto)
```

---

## ⚡ Características Principales

✅ **Matriz Bidimensional 8×10** - 80 asientos  
✅ **Dos Estados** - Disponible / Ocupado  
✅ **Visualización ASCII** - Fácil de ver  
✅ **Validación Completa** - Sin errores  
✅ **Operaciones Rápidas** - O(1) acceso  
✅ **TypeScript Tipado** - Seguro de tipos  
✅ **Sin Dependencias** - Código puro  
✅ **Bien Documentado** - Guías completas  

---

## 🔧 Customización

### Cambiar Tamaño de Sala
```typescript
// Crear sala diferente (ej: 10 filas × 12 asientos)
const cinema = initializeSeatsMatrix(10, 12);
```

### Ocupación Inicial
```typescript
const cinema = initializeSeatsMatrix(8, 10);

// Ocupar algunos asientos
for (let row = 1; row <= 3; row++) {
  for (let col = 1; col <= 5; col++) {
    reserveSeatMatrix(cinema, row, col);
  }
}

displaySeatsMatrix(cinema);
```

### Reportes Personalizados
```typescript
const cinema = initializeSeatsMatrix(8, 10);

const total = 80;
const occupied = total - countAvailableSeatsMatrix(cinema);
const percentage = ((occupied / total) * 100).toFixed(2);

console.log(`Ocupación: ${percentage}%`);
```

---

## 🆘 Solución de Problemas

### "Invalid position"
- Verifica que la fila esté entre 1-8
- Verifica que el asiento esté entre 1-10

### "Seat already reserved"
- El asiento ya está ocupado
- Prueba otro asiento o libera uno primero

### Tipos incorrectos en TypeScript
- Asegúrate de pasar numbers, no strings
- `reserveSeatMatrix(matrix, 1, 5)` ✅
- `reserveSeatMatrix(matrix, "1", "5")` ❌

### Performance
- Para 80 asientos es instantáneo
- El O(1) de la matriz lo hace ideal
- Para millones, considera índices o caché

---

## 📞 Próximos Pasos

1. **Leer** [DOCUMENTATION.md](./DOCUMENTATION.md) para entender todas las funciones
2. **Explorar** [MATRIX_GUIDE.md](./MATRIX_GUIDE.md) para aprender matrices 2D
3. **Experimentar** con los ejemplos de [MATRIX_EXAMPLES.md](./MATRIX_EXAMPLES.md)
4. **Ejecutar** `npm run console` para ver todo en acción
5. **Modificar** `src/main.ts` para crear tus propias pruebas

---

## 🎓 Aprendizaje Progresivo

### Nivel Principiante
1. Entiende qué es una matriz 2D
2. Aprende a inicializar con bucles
3. Práctica acceso a elementos

### Nivel Intermedio
1. Implementa reservas y liberaciones
2. Valida entradas correctamente
3. Crea visualizaciones

### Nivel Avanzado
1. Optimiza con caché
2. Implementa búsquedas complejas
3. Crea reportes personalizados

---

¡Listo para empezar! Ejecuta `npm run console` para ver el sistema en acción.
