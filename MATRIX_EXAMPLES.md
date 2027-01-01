# Cinema Seat Booking System - Ejemplos Prácticos de Matriz 2D

## Tabla de Contenidos
1. [Ejemplos Básicos](#ejemplos-básicos)
2. [Casos de Uso Reales](#casos-de-uso-reales)
3. [Patrones de Ocupación](#patrones-de-ocupación)
4. [Consultas y Reportes](#consultas-y-reportes)
5. [Optimizaciones](#optimizaciones)

---

## Ejemplos Básicos

### Ejemplo 1: Crear e Inicializar Matriz

```typescript
// Método 1: Con bucles
const matrix1 = initializeSeatsMatrix(8, 10);
console.log(`Matriz creada: ${matrix1.length} × ${matrix1[0].length}`);

// Método 2: Con Array.from
const matrix2 = initializeSeatsMatrixConcise(8, 10);
console.log(`Matriz creada: ${matrix2.length} × ${matrix2[0].length}`);

// Ambas son equivalentes
console.log(JSON.stringify(matrix1) === JSON.stringify(matrix2)); // true
```

### Ejemplo 2: Acceder a un Asiento

```typescript
const matrix = initializeSeatsMatrix(8, 10);

// Acceder a Fila 3, Asiento 5 (usando índices 0-based)
const status = matrix[2][4];  // índice row-1, índice col-1
console.log(status); // "available"

// ⚠️ Siempre convertir de 1-based a 0-based
const userRow = 3;
const userCol = 5;
const seatStatus = matrix[userRow - 1][userCol - 1];
```

### Ejemplo 3: Modificar un Asiento

```typescript
const matrix = initializeSeatsMatrix(8, 10);

// Reservar asiento Fila 1, Asiento 1
matrix[0][0] = "occupied";
console.log(matrix[0][0]); // "occupied"

// Liberar asiento
matrix[0][0] = "available";
console.log(matrix[0][0]); // "available"
```

### Ejemplo 4: Visualizar Matriz

```typescript
const matrix = initializeSeatsMatrix(8, 10);

// Reservar algunos asientos
matrix[0][0] = "occupied";  // Fila 1, Asiento 1
matrix[0][2] = "occupied";  // Fila 1, Asiento 3
matrix[1][4] = "occupied";  // Fila 2, Asiento 5

displaySeatsMatrix(matrix);

// Output:
//     1 2 3 4 5 6 7 8 910
// 1 | X . X . . . . . . . |
// 2 | . . . . X . . . . . |
// 3 | . . . . . . . . . . |
// ... etc
```

---

## Casos de Uso Reales

### Caso 1: Venta de Una Entrada Individual

```typescript
const sellSingleTicket = (matrix: SeatStatus[][], row: number, column: number): boolean => {
  // Validar entrada del usuario
  if (row < 1 || row > 8 || column < 1 || column > 10) {
    console.log("❌ Posición inválida");
    return false;
  }
  
  // Convertir a índices 0-based
  const rowIndex = row - 1;
  const colIndex = column - 1;
  
  // Verificar disponibilidad
  if (matrix[rowIndex][colIndex] === "occupied") {
    console.log(`❌ El asiento Fila ${row}, Asiento ${column} ya está ocupado`);
    return false;
  }
  
  // Vender entrada
  matrix[rowIndex][colIndex] = "occupied";
  console.log(`✅ Entrada vendida: Fila ${row}, Asiento ${column}`);
  return true;
};

// Uso
const cinema = initializeSeatsMatrix(8, 10);
sellSingleTicket(cinema, 2, 5);  // ✅ Éxito
sellSingleTicket(cinema, 2, 5);  // ❌ Ya ocupado
```

### Caso 2: Venta de Entrada para Pareja

```typescript
const sellPairTickets = (matrix: SeatStatus[][]): { row: number; columns: [number, number] } | null => {
  // Buscar dos asientos contiguos
  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
    for (let colIndex = 0; colIndex < matrix[rowIndex].length - 1; colIndex++) {
      if (matrix[rowIndex][colIndex] === "available" && 
          matrix[rowIndex][colIndex + 1] === "available") {
        // Reservar ambos asientos
        matrix[rowIndex][colIndex] = "occupied";
        matrix[rowIndex][colIndex + 1] = "occupied";
        
        return {
          row: rowIndex + 1,
          columns: [colIndex + 1, colIndex + 2]
        };
      }
    }
  }
  
  console.log("❌ No hay dos asientos contiguos disponibles");
  return null;
};

// Uso
const cinema = initializeSeatsMatrix(8, 10);
const pair = sellPairTickets(cinema);
if (pair) {
  console.log(`✅ Pareja vendida: Fila ${pair.row}, Asientos ${pair.columns[0]}-${pair.columns[1]}`);
}
```

### Caso 3: Reembolso de Entrada

```typescript
const refundTicket = (matrix: SeatStatus[][], row: number, column: number): boolean => {
  const rowIndex = row - 1;
  const colIndex = column - 1;
  
  if (rowIndex < 0 || rowIndex >= matrix.length || colIndex < 0 || colIndex >= matrix[0].length) {
    console.log("❌ Posición inválida");
    return false;
  }
  
  if (matrix[rowIndex][colIndex] === "available") {
    console.log(`❌ El asiento Fila ${row}, Asiento ${column} ya está disponible`);
    return false;
  }
  
  matrix[rowIndex][colIndex] = "available";
  console.log(`✅ Reembolso procesado: Fila ${row}, Asiento ${column}`);
  return true;
};

// Uso
const cinema = initializeSeatsMatrix(8, 10);
sellSingleTicket(cinema, 3, 7);
// ... más tarde ...
refundTicket(cinema, 3, 7);  // ✅ Reembolso exitoso
```

### Caso 4: Ver Disponibilidad de Fila Completa

```typescript
const getRowAvailability = (matrix: SeatStatus[][], row: number): { occupied: number[]; available: number[] } => {
  const rowIndex = row - 1;
  const occupied: number[] = [];
  const available: number[] = [];
  
  if (rowIndex < 0 || rowIndex >= matrix.length) {
    return { occupied: [], available: [] };
  }
  
  for (let colIndex = 0; colIndex < matrix[rowIndex].length; colIndex++) {
    const column = colIndex + 1;
    if (matrix[rowIndex][colIndex] === "occupied") {
      occupied.push(column);
    } else {
      available.push(column);
    }
  }
  
  return { occupied, available };
};

// Uso
const cinema = initializeSeatsMatrix(8, 10);
sellSingleTicket(cinema, 2, 2);
sellSingleTicket(cinema, 2, 5);
sellSingleTicket(cinema, 2, 6);

const availability = getRowAvailability(cinema, 2);
console.log(`Fila 2 - Ocupados: ${availability.occupied.join(", ")}`);  // 2, 5, 6
console.log(`Fila 2 - Disponibles: ${availability.available.join(", ")}`); // 1, 3, 4, 7, 8, 9, 10
```

---

## Patrones de Ocupación

### Patrón 1: Ocupación Secuencial (De Adelante Hacia Atrás)

```typescript
const occupySequentially = (matrix: SeatStatus[][], count: number): number => {
  let occupiedCount = 0;
  
  for (let rowIndex = 0; rowIndex < matrix.length && occupiedCount < count; rowIndex++) {
    for (let colIndex = 0; colIndex < matrix[rowIndex].length && occupiedCount < count; colIndex++) {
      if (matrix[rowIndex][colIndex] === "available") {
        matrix[rowIndex][colIndex] = "occupied";
        occupiedCount++;
      }
    }
  }
  
  return occupiedCount;
};

// Uso: Ocupar 20 asientos
const cinema = initializeSeatsMatrix(8, 10);
const occupied = occupySequentially(cinema, 20);
console.log(`Asientos ocupados: ${occupied}`);
displaySeatsMatrix(cinema);
```

### Patrón 2: Ocupación en Tablero de Ajedrez

```typescript
const occupyCheckerboard = (matrix: SeatStatus[][]): number => {
  let count = 0;
  
  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
    for (let colIndex = 0; colIndex < matrix[rowIndex].length; colIndex++) {
      if ((rowIndex + colIndex) % 2 === 0) {
        matrix[rowIndex][colIndex] = "occupied";
        count++;
      }
    }
  }
  
  return count;
};

// Uso
const cinema = initializeSeatsMatrix(8, 10);
const occupied = occupyCheckerboard(cinema);
console.log(`Asientos en patrón ajedrez: ${occupied}`); // 40
displaySeatsMatrix(cinema);
```

### Patrón 3: Ocupación por Secciones

```typescript
const occupyBySection = (matrix: SeatStatus[][], startRow: number, endRow: number, startCol: number, endCol: number): number => {
  let count = 0;
  
  for (let rowIndex = startRow - 1; rowIndex < endRow && rowIndex < matrix.length; rowIndex++) {
    for (let colIndex = startCol - 1; colIndex < endCol && colIndex < matrix[0].length; colIndex++) {
      if (matrix[rowIndex][colIndex] === "available") {
        matrix[rowIndex][colIndex] = "occupied";
        count++;
      }
    }
  }
  
  return count;
};

// Uso: Ocupar sección Filas 2-4, Asientos 5-7
const cinema = initializeSeatsMatrix(8, 10);
const occupied = occupyBySection(cinema, 2, 5, 5, 8);  // rows 2-4, cols 5-7
console.log(`Asientos ocupados en sección: ${occupied}`); // 9
displaySeatsMatrix(cinema);
```

---

## Consultas y Reportes

### Reporte 1: Estadísticas Generales

```typescript
const generateReport = (matrix: SeatStatus[][]): void => {
  const totalSeats = matrix.length * matrix[0].length;
  const occupiedSeats = matrix.reduce((total, row) => 
    total + row.filter(s => s === "occupied").length, 0
  );
  const availableSeats = totalSeats - occupiedSeats;
  const occupancyRate = ((occupiedSeats / totalSeats) * 100).toFixed(2);
  
  console.log("\n📊 REPORTE DE OCUPACIÓN\n");
  console.log(`  Total de asientos:    ${totalSeats}`);
  console.log(`  Asientos ocupados:    ${occupiedSeats}`);
  console.log(`  Asientos disponibles: ${availableSeats}`);
  console.log(`  Tasa de ocupación:    ${occupancyRate}%`);
  console.log();
};

// Uso
const cinema = initializeSeatsMatrix(8, 10);
occupySequentially(cinema, 25);
generateReport(cinema);
// Output:
//   Total de asientos:    80
//   Asientos ocupados:    25
//   Asientos disponibles: 55
//   Tasa de ocupación:    31.25%
```

### Reporte 2: Ocupación por Fila

```typescript
const reportByRow = (matrix: SeatStatus[][]): void => {
  console.log("\n📊 OCUPACIÓN POR FILA\n");
  
  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
    const occupiedCount = matrix[rowIndex].filter(s => s === "occupied").length;
    const availableCount = matrix[rowIndex].length - occupiedCount;
    const percentage = ((occupiedCount / matrix[rowIndex].length) * 100).toFixed(0);
    
    const bar = "█".repeat(occupiedCount) + "░".repeat(availableCount);
    console.log(`  Fila ${rowIndex + 1}: ${bar} ${occupiedCount}/${matrix[rowIndex].length} (${percentage}%)`);
  }
  
  console.log();
};

// Uso
const cinema = initializeSeatsMatrix(8, 10);
occupySequentially(cinema, 25);
reportByRow(cinema);
// Output:
//   Fila 1: ██████████ 10/10 (100%)
//   Fila 2: ███████░░░ 7/10 (70%)
//   Fila 3: ░░░░░░░░░░ 0/10 (0%)
//   ...
```

### Reporte 3: Encontrar Mejor Opción

```typescript
const findBestAvailableSeats = (matrix: SeatStatus[][], needed: number): { row: number; seats: number[] } | null => {
  // Preferencia: Filas del medio, asientos en el medio
  const preferredRows = [4, 5, 3, 6, 2, 7, 1, 8];
  
  for (const row of preferredRows) {
    const rowIndex = row - 1;
    const availableInRow: number[] = [];
    
    for (let colIndex = 0; colIndex < matrix[rowIndex].length; colIndex++) {
      if (matrix[rowIndex][colIndex] === "available") {
        availableInRow.push(colIndex + 1);
      }
    }
    
    // Si hay suficientes asientos contiguos
    if (availableInRow.length >= needed) {
      return {
        row,
        seats: availableInRow.slice(0, needed)
      };
    }
  }
  
  return null;
};

// Uso
const cinema = initializeSeatsMatrix(8, 10);
const best = findBestAvailableSeats(cinema, 3);
if (best) {
  console.log(`✅ Mejor opción: Fila ${best.row}, Asientos ${best.seats.join(", ")}`);
}
```

---

## Optimizaciones

### Optimización 1: Caché de Disponibilidad

```typescript
interface CachedMatrix {
  matrix: SeatStatus[][];
  availableCount: number;
  lastUpdated: number;
}

const createCachedMatrix = (rows: number, columns: number): CachedMatrix => {
  return {
    matrix: initializeSeatsMatrix(rows, columns),
    availableCount: rows * columns,
    lastUpdated: Date.now()
  };
};

const reserveWithCache = (cached: CachedMatrix, row: number, col: number): boolean => {
  const rowIndex = row - 1;
  const colIndex = col - 1;
  
  if (cached.matrix[rowIndex][colIndex] === "occupied") return false;
  
  cached.matrix[rowIndex][colIndex] = "occupied";
  cached.availableCount--;  // Actualizar caché
  cached.lastUpdated = Date.now();
  
  return true;
};

// Uso
const cached = createCachedMatrix(8, 10);
reserveWithCache(cached, 1, 1);
console.log(`Disponibles: ${cached.availableCount}`); // 79 (sin recalcular)
```

### Optimización 2: Índice Espacial

```typescript
const buildIndex = (matrix: SeatStatus[][]): Map<string, boolean> => {
  const index = new Map<string, boolean>();
  
  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[row].length; col++) {
      const key = `${row}-${col}`;
      index.set(key, matrix[row][col] === "available");
    }
  }
  
  return index;
};

// Acceso O(1) con índice
const isAvailableIndexed = (index: Map<string, boolean>, row: number, col: number): boolean => {
  return index.get(`${row - 1}-${col - 1}`) ?? false;
};
```

---

## Resumen de Funciones Disponibles

| Función | Parámetros | Retorna | Complejidad |
|---------|-----------|---------|-------------|
| `initializeSeatsMatrix()` | rows, columns | SeatStatus[][] | O(n×m) |
| `initializeSeatsMatrixConcise()` | rows, columns | SeatStatus[][] | O(n×m) |
| `displaySeatsMatrix()` | matrix | void | O(n×m) |
| `isSeatAvailableMatrix()` | matrix, row, col | boolean | O(1) |
| `reserveSeatMatrix()` | matrix, row, col | boolean | O(1) |
| `releaseSeatMatrix()` | matrix, row, col | boolean | O(1) |
| `countAvailableSeatsMatrix()` | matrix | number | O(n×m) |
| `getAvailableSeatsInRowMatrix()` | matrix, row | number[] | O(m) |
| `findTwoAdjacentSeatsMatrix()` | matrix | Pair \| null | O(n×m) |
| `reserveTwoAdjacentSeatsMatrix()` | matrix | boolean | O(n×m) |

---

## Pruebas Recomendadas

```typescript
// Prueba: Vender todas las entradas
const testSellAll = () => {
  const cinema = initializeSeatsMatrix(8, 10);
  
  for (let row = 1; row <= 8; row++) {
    for (let col = 1; col <= 10; col++) {
      sellSingleTicket(cinema, row, col);
    }
  }
  
  console.log(`Disponibles: ${countAvailableSeatsMatrix(cinema)}`); // 0
};

// Prueba: Ocupación aleatorea
const testRandomOccupancy = () => {
  const cinema = initializeSeatsMatrix(8, 10);
  
  for (let i = 0; i < 40; i++) {
    const row = Math.floor(Math.random() * 8) + 1;
    const col = Math.floor(Math.random() * 10) + 1;
    sellSingleTicket(cinema, row, col);
  }
  
  generateReport(cinema);
};

// Prueba: Cancelaciones
const testCancellations = () => {
  const cinema = initializeSeatsMatrix(8, 10);
  
  sellSingleTicket(cinema, 1, 1);
  sellSingleTicket(cinema, 2, 2);
  sellSingleTicket(cinema, 3, 3);
  
  console.log(`Antes: ${countAvailableSeatsMatrix(cinema)}`); // 77
  
  refundTicket(cinema, 1, 1);
  refundTicket(cinema, 2, 2);
  
  console.log(`Después: ${countAvailableSeatsMatrix(cinema)}`); // 79
};
```

---

¡Estos ejemplos demuestran la versatilidad y poder de las matrices bidimensionales para gestionar sistemas de reserva!
