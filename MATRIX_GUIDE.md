# Cinema Seat Booking System - Guía de Matriz Bidimensional

## Función Principal: Inicializar Matriz de Asientos 2D

### Descripción
Una matriz bidimensional (2D) es una estructura de datos que representa un arreglo de filas y columnas, perfecta para modelar la disposición física de asientos en una sala de cine.

Para el sistema de reserva de cine:
- **8 filas** (representing rows 1-8)
- **10 columnas** (representing seats 1-10)
- **Total: 80 asientos**

---

## Función 1: Con Bucles Anidados (Tradicional)

```typescript
const initializeSeatsMatrix = (rows: number = 8, columns: number = 10): SeatStatus[][] => {
  const matrix: SeatStatus[][] = [];
  
  for (let row = 0; row < rows; row++) {
    matrix[row] = [];
    for (let col = 0; col < columns; col++) {
      matrix[row][col] = "available";
    }
  }
  
  return matrix;
};
```

### Cómo Funciona

1. **Declarar matriz vacía**: `const matrix: SeatStatus[][] = [];`
   - `SeatStatus[][]` = matriz bidimensional de strings ("available" | "occupied")

2. **Bucle externo** (filas):
   ```typescript
   for (let row = 0; row < rows; row++) {
   ```
   - Itera 8 veces (0 a 7)

3. **Crear fila**: 
   ```typescript
   matrix[row] = [];
   ```
   - Inicializa un array para cada fila

4. **Bucle interno** (columnas):
   ```typescript
   for (let col = 0; col < columns; col++) {
       matrix[row][col] = "available";
   }
   ```
   - Llena cada celda con "available"
   - Itera 10 veces (0 a 9)

5. **Retornar matriz**: `return matrix;`

### Estructura Resultante

```typescript
[
  ["available", "available", "available", ..., "available"],  // Fila 0 (10 elementos)
  ["available", "available", "available", ..., "available"],  // Fila 1
  ["available", "available", "available", ..., "available"],  // Fila 2
  ["available", "available", "available", ..., "available"],  // Fila 3
  ["available", "available", "available", ..., "available"],  // Fila 4
  ["available", "available", "available", ..., "available"],  // Fila 5
  ["available", "available", "available", ..., "available"],  // Fila 6
  ["available", "available", "available", ..., "available"],  // Fila 7
]
```

### Visualización

```
Matriz[fila][columna]

Matriz[0][0] Matriz[0][1] Matriz[0][2] ... Matriz[0][9]
Matriz[1][0] Matriz[1][1] Matriz[1][2] ... Matriz[1][9]
Matriz[2][0] Matriz[2][1] Matriz[2][2] ... Matriz[2][9]
...
Matriz[7][0] Matriz[7][1] Matriz[7][2] ... Matriz[7][9]
```

### Complejidad
- **Tiempo**: O(rows × columns) = O(8 × 10) = O(80)
- **Espacio**: O(rows × columns) = O(80)

### Ventajas
✅ Muy legible y clara
✅ Fácil de entender
✅ Flexible (funciona con cualquier tamaño)

### Desventajas
❌ Más verboso que alternativas
❌ Dos bucles anidados pueden ser confusos para principiantes

---

## Función 2: Con Array.from (Conciso y Funcional)

```typescript
const initializeSeatsMatrixConcise = (rows: number = 8, columns: number = 10): SeatStatus[][] => {
  return Array.from({ length: rows }, () =>
    Array.from({ length: columns }, () => "available")
  );
};
```

### Cómo Funciona

1. **Array.from()** crea un array:
   ```typescript
   Array.from({ length: 8 }, () => /* ... */)
   ```
   - Crea un array de 8 elementos
   - La función callback se ejecuta 8 veces

2. **Para cada fila**, crea otro Array.from:
   ```typescript
   Array.from({ length: 10 }, () => "available")
   ```
   - Crea un array de 10 elementos
   - Cada elemento es "available"

3. **Resultado**: Array de 8 arrays, cada uno con 10 strings

### Es Equivalente a

```typescript
Array.from(
  { length: 8 },
  (_, rowIndex) => {
    console.log(`Creando fila ${rowIndex}`);
    return Array.from(
      { length: 10 },
      (_, colIndex) => {
        console.log(`  Creando columna ${colIndex}`);
        return "available";
      }
    );
  }
);
```

### Ventajas
✅ Una sola línea (más conciso)
✅ Enfoque funcional (declarativo, no imperativo)
✅ Menos variables temporales

### Desventajas
❌ Menos legible para principiantes
❌ Requiere entender `Array.from` y funciones de orden superior

---

## Accediendo a Elementos de la Matriz

### Acceso a un Asiento Específico

```typescript
const matrix = initializeSeatsMatrix(8, 10);

// Acceder a Fila 1 (índice 0), Columna 5 (índice 4)
const seatStatus = matrix[0][4];  // "available"

// ⚠️ IMPORTANTE: Los índices de la matriz son 0-based
// Pero en el cine usamos numeración 1-based (filas 1-8, asientos 1-10)
// Conversión: índice = valor - 1
```

### Ejemplo: Acceder a Fila 3, Asiento 7

```typescript
const row = 3;        // Número de fila del usuario (1-based)
const column = 7;     // Número de asiento del usuario (1-based)

// Convertir a índices 0-based
const rowIndex = row - 1;      // 2
const colIndex = column - 1;   // 6

// Acceder a la matriz
const status = matrix[rowIndex][colIndex];
console.log(status); // "available" o "occupied"
```

---

## Modificando Estados en la Matriz

### Reservar un Asiento

```typescript
const reserveSeat = (matrix: SeatStatus[][], row: number, column: number): boolean => {
  // Convertir a índices 0-based
  const rowIndex = row - 1;
  const colIndex = column - 1;
  
  // Validar límites
  if (rowIndex < 0 || rowIndex >= matrix.length) return false;
  if (colIndex < 0 || colIndex >= matrix[0].length) return false;
  
  // Verificar si está disponible
  if (matrix[rowIndex][colIndex] === "occupied") {
    console.log("❌ Asiento ya está reservado");
    return false;
  }
  
  // Cambiar estado
  matrix[rowIndex][colIndex] = "occupied";
  console.log("✅ Asiento reservado");
  return true;
};
```

### Liberar un Asiento

```typescript
const releaseSeat = (matrix: SeatStatus[][], row: number, column: number): boolean => {
  const rowIndex = row - 1;
  const colIndex = column - 1;
  
  if (rowIndex < 0 || rowIndex >= matrix.length) return false;
  if (colIndex < 0 || colIndex >= matrix[0].length) return false;
  
  matrix[rowIndex][colIndex] = "available";
  return true;
};
```

---

## Iterando Sobre la Matriz

### Iterar Todas las Celdas

```typescript
const matrix = initializeSeatsMatrix(8, 10);

// Iterar sobre filas
for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
  // Iterar sobre columnas de esa fila
  for (let colIndex = 0; colIndex < matrix[rowIndex].length; colIndex++) {
    const status = matrix[rowIndex][colIndex];
    const row = rowIndex + 1;
    const col = colIndex + 1;
    console.log(`Fila ${row}, Asiento ${col}: ${status}`);
  }
}
```

### Contar Asientos Disponibles

```typescript
const countAvailable = (matrix: SeatStatus[][]): number => {
  let count = 0;
  for (const row of matrix) {
    for (const seat of row) {
      if (seat === "available") count++;
    }
  }
  return count;
};
```

### Versión Funcional (con reduce y filter)

```typescript
const countAvailableFunctional = (matrix: SeatStatus[][]): number => {
  return matrix.reduce((total, row) => 
    total + row.filter(seat => seat === "available").length, 0
  );
};
```

---

## Operaciones Comunes con Matrices

### 1. Visualizar la Matriz

```typescript
const displayMatrix = (matrix: SeatStatus[][]): void => {
  for (let row = 0; row < matrix.length; row++) {
    let line = `Fila ${row + 1}: `;
    for (let col = 0; col < matrix[row].length; col++) {
      line += matrix[row][col] === "available" ? "." : "X";
      line += " ";
    }
    console.log(line);
  }
};
```

### 2. Encontrar Asientos Contiguos

```typescript
const findTwoAdjacent = (matrix: SeatStatus[][]): { row: number; cols: [number, number] } | null => {
  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
    for (let colIndex = 0; colIndex < matrix[rowIndex].length - 1; colIndex++) {
      if (matrix[rowIndex][colIndex] === "available" && 
          matrix[rowIndex][colIndex + 1] === "available") {
        return {
          row: rowIndex + 1,
          cols: [colIndex + 1, colIndex + 2]
        };
      }
    }
  }
  return null;
};
```

### 3. Contar Ocupados por Fila

```typescript
const occupiedPerRow = (matrix: SeatStatus[][]): number[] => {
  return matrix.map(row => 
    row.filter(seat => seat === "occupied").length
  );
};
```

---

## Comparación: Matriz 2D vs Array Lineal

### Matriz 2D: SeatStatus[][]

```typescript
// Estructura
const matrix: SeatStatus[][] = [
  ["available", "occupied", "available", ...],
  ["available", "available", "available", ...],
  ...
];

// Acceso
matrix[rowIndex][colIndex]  // O(1) - Muy rápido

// Ventajas
✅ Acceso O(1) a cualquier asiento
✅ Estructura intuitiva (fila, columna)
✅ Bajo uso de memoria
✅ Fácil visualizar mentalmente

// Desventajas
❌ No puede almacenar metadatos
❌ Conversión de índices (1-based → 0-based)
```

### Array Lineal con Metadata: Seat[]

```typescript
// Estructura
interface Seat {
  row: number;
  column: number;
  status: SeatStatus;
}

const seats: Seat[] = [
  { row: 1, column: 1, status: "available" },
  { row: 1, column: 2, status: "occupied" },
  ...
];

// Acceso
seats.find(s => s.row === row && s.column === col)  // O(n) - Más lento

// Ventajas
✅ Puede agregar metadatos (cliente, fecha, etc.)
✅ Más flexible y escalable
✅ No requiere conversión de índices

// Desventajas
❌ Acceso O(n) - Búsqueda lenta
❌ Mayor uso de memoria
❌ Requiere índices o estructuras de datos auxiliares
```

---

## Cuándo Usar Cada Representación

### Usar Matriz 2D cuando:
- ✅ Necesitas acceso rápido (O(1)) a asientos
- ✅ Solo necesitas almacenar estado (disponible/ocupado)
- ✅ Tienes limitaciones de memoria
- ✅ Quieres una estructura simple y clara

### Usar Array Lineal cuando:
- ✅ Necesitas metadatos adicionales (cliente, fecha, precio, etc.)
- ✅ Quieres iterar sobre todas las reservas
- ✅ Planeas agregar funcionalidades complejas
- ✅ Necesitas flexibilidad para futuras extensiones

---

## Ejemplo Práctico Completo

```typescript
// Inicializar
const matrix = initializeSeatsMatrix(8, 10);

// Reservar algunos asientos
reserveSeatMatrix(matrix, 1, 1);
reserveSeatMatrix(matrix, 1, 2);
reserveSeatMatrix(matrix, 5, 5);

// Visualizar
displaySeatsMatrix(matrix);

// Contar disponibles
const available = countAvailableSeatsMatrix(matrix);
console.log(`Disponibles: ${available}/80`);

// Encontrar dos contiguos
const pair = findTwoAdjacentSeatsMatrix(matrix);
if (pair) {
  console.log(`Pareja encontrada: Fila ${pair.row}, Asientos ${pair.columns}`);
}

// Liberar un asiento
releaseSeatMatrix(matrix, 1, 1);

// Visualizar de nuevo
displaySeatsMatrix(matrix);
```

---

## Complejidad Algorítmica Resumida

| Operación | Matriz 2D | Array 1D |
|-----------|-----------|----------|
| Crear | O(n×m) | O(n×m) |
| Acceder | O(1) | O(n) |
| Modificar | O(1) | O(n) |
| Contar | O(n×m) | O(n×m) |
| Buscar Disponibles | O(n×m) | O(n×m) |
| Encontrar Pareja | O(n×m) | O(n×m) |

Para 80 asientos (8×10):
- Todas las operaciones son prácticamente instantáneas
- La diferencia solo importa a escala de millones

---

## Conclusión

La **matriz bidimensional (SeatStatus[][])** es ideal para este sistema de reserva de cine porque:

1. ✅ Acceso O(1) a cualquier asiento
2. ✅ Estructura natural que refleja la disposición física
3. ✅ Bajo uso de memoria
4. ✅ Código limpio y directo

Con 80 asientos, ambas representaciones funcionan perfectamente, pero la matriz 2D es más eficiente y clara para este caso de uso específico.

Para futuras ampliaciones (millones de asientos, múltiples cines, datos complejos), podrías considerar:
- Mapas de hash para acceso O(1) con metadatos
- Bases de datos indexadas
- Caché distribuida
