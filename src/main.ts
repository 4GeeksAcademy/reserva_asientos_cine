// Cinema Seat Booking System
// Sistema de Reserva de Asientos para Cine

type SeatStatus = "available" | "occupied";

interface Seat {
  row: number;
  column: number;
  status: SeatStatus;
}

interface CinemaSeatBookingSystem {
  readonly rows: number;
  readonly columns: number;
  seats: Seat[];
}

// ============================================
// MATRIZ BIDIMENSIONAL: Representación 2D
// ============================================

/**
 * Inicializa una matriz bidimensional de asientos (8 × 10)
 * Retorna un arreglo 2D donde cada elemento es un SeatStatus
 * @param rows - Número de filas (por defecto 8)
 * @param columns - Número de columnas (por defecto 10)
 * @returns Matriz bidimensional de SeatStatus
 */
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

/**
 * Inicializa una matriz bidimensional usando Array.fill (alternativa más concisa)
 * @param rows - Número de filas (por defecto 8)
 * @param columns - Número de columnas (por defecto 10)
 * @returns Matriz bidimensional de SeatStatus
 */
const initializeSeatsMatrixConcise = (rows: number = 8, columns: number = 10): SeatStatus[][] => {
  return Array.from({ length: rows }, () =>
    Array.from({ length: columns }, () => "available")
  );
};

/**
 * Visualiza una matriz bidimensional de asientos
 * @param matrix - Matriz bidimensional de SeatStatus
 */
const displaySeatsMatrix = (matrix: SeatStatus[][]): void => {
  console.log("\n🎬 Cinema Hall Layout - Matrix Format\n");
  
  const rows = matrix.length;
  const cols = matrix[0]?.length || 0;
  
  // Header con números de columna
  console.log("   " + Array.from({ length: cols }, (_, i) => String(i + 1).padStart(2, " ")).join(""));
  
  // Filas con números de fila
  for (let row = 0; row < rows; row++) {
    const rowDisplay = matrix[row]
      .map(seat => seat === "available" ? " ." : " X")
      .join("");
    console.log(`${row + 1} |${rowDisplay} |`);
  }
  
  console.log("\n. = Available | X = Occupied\n");
};

/**
 * Consulta si un asiento está disponible (matriz)
 * @param matrix - Matriz bidimensional de asientos
 * @param row - Fila (1-8)
 * @param column - Columna (1-10)
 * @returns true si el asiento está disponible
 */
const isSeatAvailableMatrix = (matrix: SeatStatus[][], row: number, column: number): boolean => {
  // Convertir a índices 0-based
  const rowIndex = row - 1;
  const colIndex = column - 1;
  
  // Validar límites
  if (rowIndex < 0 || rowIndex >= matrix.length || colIndex < 0 || colIndex >= matrix[0].length) {
    return false;
  }
  
  return matrix[rowIndex][colIndex] === "available";
};

/**
 * Reserva un asiento en la matriz
 * @param matrix - Matriz bidimensional de asientos
 * @param row - Fila (1-8)
 * @param column - Columna (1-10)
 * @returns true si la reserva fue exitosa
 */
const reserveSeatMatrix = (matrix: SeatStatus[][], row: number, column: number): boolean => {
  const rowIndex = row - 1;
  const colIndex = column - 1;
  
  // Validar límites
  if (rowIndex < 0 || rowIndex >= matrix.length || colIndex < 0 || colIndex >= matrix[0].length) {
    console.log(`❌ Invalid position: Row ${row}, Seat ${column}`);
    return false;
  }
  
  // Verificar si está disponible
  if (matrix[rowIndex][colIndex] === "occupied") {
    console.log(`❌ Seat already reserved: Row ${row}, Seat ${column}`);
    return false;
  }
  
  // Reservar asiento
  matrix[rowIndex][colIndex] = "occupied";
  console.log(`✅ Seat reserved: Row ${row}, Seat ${column}`);
  return true;
};

/**
 * Libera un asiento en la matriz
 * @param matrix - Matriz bidimensional de asientos
 * @param row - Fila (1-8)
 * @param column - Columna (1-10)
 * @returns true si la liberación fue exitosa
 */
const releaseSeatMatrix = (matrix: SeatStatus[][], row: number, column: number): boolean => {
  const rowIndex = row - 1;
  const colIndex = column - 1;
  
  // Validar límites
  if (rowIndex < 0 || rowIndex >= matrix.length || colIndex < 0 || colIndex >= matrix[0].length) {
    console.log(`❌ Invalid position: Row ${row}, Seat ${column}`);
    return false;
  }
  
  // Verificar si está ocupado
  if (matrix[rowIndex][colIndex] === "available") {
    console.log(`❌ Seat is already available: Row ${row}, Seat ${column}`);
    return false;
  }
  
  // Liberar asiento
  matrix[rowIndex][colIndex] = "available";
  console.log(`✅ Seat released: Row ${row}, Seat ${column}`);
  return true;
};

/**
 * Cuenta los asientos disponibles en la matriz
 * @param matrix - Matriz bidimensional de asientos
 * @returns Número de asientos disponibles
 */
const countAvailableSeatsMatrix = (matrix: SeatStatus[][]): number => {
  return matrix.reduce((total, row) => {
    return total + row.filter(seat => seat === "available").length;
  }, 0);
};

/**
 * Obtiene los asientos disponibles en una fila específica
 * @param matrix - Matriz bidimensional de asientos
 * @param row - Fila (1-8)
 * @returns Array con los números de columna de asientos disponibles
 */
const getAvailableSeatsInRowMatrix = (matrix: SeatStatus[][], row: number): number[] => {
  const rowIndex = row - 1;
  
  if (rowIndex < 0 || rowIndex >= matrix.length) {
    return [];
  }
  
  return matrix[rowIndex]
    .map((seat, index) => ({ seat, column: index + 1 }))
    .filter(({ seat }) => seat === "available")
    .map(({ column }) => column);
};

/**
 * Encuentra dos asientos contiguos disponibles en la misma fila (matriz)
 * @param matrix - Matriz bidimensional de asientos
 * @returns Objeto con fila y números de columna, o null si no hay disponibles
 */
const findTwoAdjacentSeatsMatrix = (matrix: SeatStatus[][]): { row: number; columns: [number, number] } | null => {
  for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
    for (let colIndex = 0; colIndex < matrix[rowIndex].length - 1; colIndex++) {
      if (matrix[rowIndex][colIndex] === "available" && matrix[rowIndex][colIndex + 1] === "available") {
        return {
          row: rowIndex + 1,
          columns: [colIndex + 1, colIndex + 2]
        };
      }
    }
  }
  return null;
};

/**
 * Reserva dos asientos contiguos automáticamente (matriz)
 * @param matrix - Matriz bidimensional de asientos
 * @returns true si la reserva fue exitosa
 */
const reserveTwoAdjacentSeatsMatrix = (matrix: SeatStatus[][]): boolean => {
  const twoSeats = findTwoAdjacentSeatsMatrix(matrix);
  
  if (!twoSeats) {
    console.log(`❌ No two adjacent seats available`);
    return false;
  }
  
  const [col1, col2] = twoSeats.columns;
  reserveSeatMatrix(matrix, twoSeats.row, col1);
  reserveSeatMatrix(matrix, twoSeats.row, col2);
  return true;
};

// ============================================
// ARRAY LINEAL: Representación original
// ============================================

// Initialize cinema hall: 8 rows × 10 columns
const createCinemaHall = (rows: number, columns: number): CinemaSeatBookingSystem => {
  const seats: Seat[] = [];
  
  for (let row = 1; row <= rows; row++) {
    for (let col = 1; col <= columns; col++) {
      seats.push({ row, column: col, status: "available" });
    }
  }
  
  return { rows, columns, seats };
};

// Display current state of seats
const displaySeats = (cinema: CinemaSeatBookingSystem): void => {
  console.log("\n🎬 Cinema Hall Layout (8 rows × 10 seats)\n");
  console.log("   " + Array.from({ length: cinema.columns }, (_, i) => String(i + 1).padStart(2, " ")).join(""));
  
  for (let row = 1; row <= cinema.rows; row++) {
    const rowSeats = cinema.seats.filter(seat => seat.row === row);
    const rowDisplay = rowSeats
      .map(seat => seat.status === "available" ? " ." : " X")
      .join("");
    console.log(`${row} |${rowDisplay} |`);
  }
  
  console.log("\n. = Available | X = Occupied\n");
};

// Check if a specific seat is available
const isSeatAvailable = (cinema: CinemaSeatBookingSystem, row: number, column: number): boolean => {
  const seat = cinema.seats.find(s => s.row === row && s.column === column);
  return seat ? seat.status === "available" : false;
};

// Validate seat position
const isValidPosition = (cinema: CinemaSeatBookingSystem, row: number, column: number): boolean => {
  return row >= 1 && row <= cinema.rows && column >= 1 && column <= cinema.columns;
};

// Reserve a specific seat
const reserveSeat = (cinema: CinemaSeatBookingSystem, row: number, column: number): boolean => {
  if (!isValidPosition(cinema, row, column)) {
    console.log(`❌ Invalid position: Row ${row}, Seat ${column}`);
    return false;
  }

  const seat = cinema.seats.find(s => s.row === row && s.column === column);
  
  if (!seat) {
    console.log(`❌ Seat not found: Row ${row}, Seat ${column}`);
    return false;
  }

  if (seat.status === "occupied") {
    console.log(`❌ Seat already reserved: Row ${row}, Seat ${column}`);
    return false;
  }

  seat.status = "occupied";
  console.log(`✅ Seat reserved: Row ${row}, Seat ${column}`);
  return true;
};

// Release a reserved seat
const releaseSeat = (cinema: CinemaSeatBookingSystem, row: number, column: number): boolean => {
  if (!isValidPosition(cinema, row, column)) {
    console.log(`❌ Invalid position: Row ${row}, Seat ${column}`);
    return false;
  }

  const seat = cinema.seats.find(s => s.row === row && s.column === column);
  
  if (!seat) {
    console.log(`❌ Seat not found: Row ${row}, Seat ${column}`);
    return false;
  }

  if (seat.status === "available") {
    console.log(`❌ Seat is already available: Row ${row}, Seat ${column}`);
    return false;
  }

  seat.status = "available";
  console.log(`✅ Seat released: Row ${row}, Seat ${column}`);
  return true;
};

// Count available seats
const countAvailableSeats = (cinema: CinemaSeatBookingSystem): number => {
  return cinema.seats.filter(seat => seat.status === "available").length;
};

// Find two adjacent available seats in the same row
const findTwoAdjacentSeats = (cinema: CinemaSeatBookingSystem): { row: number; columns: [number, number] } | null => {
  for (let row = 1; row <= cinema.rows; row++) {
    const rowSeats = cinema.seats.filter(s => s.row === row);
    
    for (let i = 0; i < rowSeats.length - 1; i++) {
      if (rowSeats[i].status === "available" && rowSeats[i + 1].status === "available") {
        return {
          row,
          columns: [rowSeats[i].column, rowSeats[i + 1].column]
        };
      }
    }
  }
  
  return null;
};

// Reserve two adjacent seats in the same row
const reserveTwoAdjacentSeats = (cinema: CinemaSeatBookingSystem): boolean => {
  const twoSeats = findTwoAdjacentSeats(cinema);
  
  if (!twoSeats) {
    console.log(`❌ No two adjacent seats available`);
    return false;
  }

  const [col1, col2] = twoSeats.columns;
  reserveSeat(cinema, twoSeats.row, col1);
  reserveSeat(cinema, twoSeats.row, col2);
  return true;
};

// Get available seats in a specific row
const getAvailableSeatsInRow = (cinema: CinemaSeatBookingSystem, row: number): number[] => {
  if (!isValidPosition(cinema, row, 1)) {
    return [];
  }
  
  return cinema.seats
    .filter(s => s.row === row && s.status === "available")
    .map(s => s.column)
    .sort((a, b) => a - b);
};

// Demo and testing
const main = (): void => {
  console.log("╔════════════════════════════════════════════════════════╗");
  console.log("║   🎬 Cinema Seat Booking System - Complete Demo 🎬    ║");
  console.log("╚════════════════════════════════════════════════════════╝");
  
  // ========================================
  // PARTE 1: DEMOSTRACIÓN CON MATRIZ 2D
  // ========================================
  console.log("\n\n═══════════════════════════════════════════════════════");
  console.log("PARTE 1: Representación Bidimensional (Matriz 2D)");
  console.log("═══════════════════════════════════════════════════════\n");
  
  console.log("📋 Inicializando matriz bidimensional de asientos (8 × 10)...\n");
  
  // Opción 1: Usando bucles
  console.log("Opción A: Usando bucles for anidados");
  const matrixA = initializeSeatsMatrix(8, 10);
  console.log(`✅ Matriz creada: ${matrixA.length} filas × ${matrixA[0].length} columnas`);
  console.log(`📊 Total de asientos: ${matrixA.length * matrixA[0].length}\n`);
  
  // Opción 2: Usando Array.from
  console.log("Opción B: Usando Array.from (forma más concisa)");
  const matrixB = initializeSeatsMatrixConcise(8, 10);
  console.log(`✅ Matriz creada: ${matrixB.length} filas × ${matrixB[0].length} columnas`);
  console.log(`📊 Total de asientos: ${matrixB.length * matrixB[0].length}\n`);
  
  // Visualizar matriz inicial
  console.log("Estado inicial de la sala:\n");
  displaySeatsMatrix(matrixB);
  
  // Test 1: Reservar asientos en matriz
  console.log("--- Test 1: Reservar asientos individuales en matriz ---");
  reserveSeatMatrix(matrixB, 1, 1);
  reserveSeatMatrix(matrixB, 1, 2);
  reserveSeatMatrix(matrixB, 2, 5);
  reserveSeatMatrix(matrixB, 3, 3);
  
  // Test 2: Consultar disponibilidad en matriz
  console.log("\n--- Test 2: Consultar disponibilidad en matriz ---");
  console.log(`Fila 1, Asiento 3: ${isSeatAvailableMatrix(matrixB, 1, 3) ? "Available ✅" : "Occupied ❌"}`);
  console.log(`Fila 1, Asiento 1: ${isSeatAvailableMatrix(matrixB, 1, 1) ? "Available ✅" : "Occupied ❌"}`);
  
  // Test 3: Listar disponibles en fila
  console.log("\n--- Test 3: Asientos disponibles en fila 1 (matriz) ---");
  const availableInRowMatrix = getAvailableSeatsInRowMatrix(matrixB, 1);
  console.log(`Disponibles: ${availableInRowMatrix.join(", ")}`);
  
  // Test 4: Encontrar dos contiguos
  console.log("\n--- Test 4: Buscar dos asientos contiguos en matriz ---");
  const twoPairMatrix = findTwoAdjacentSeatsMatrix(matrixB);
  if (twoPairMatrix) {
    console.log(`✅ Encontrados: Fila ${twoPairMatrix.row}, Asientos ${twoPairMatrix.columns[0]} y ${twoPairMatrix.columns[1]}`);
  }
  
  // Test 5: Reservar dos contiguos
  console.log("\n--- Test 5: Reservar dos asientos contiguos en matriz ---");
  reserveTwoAdjacentSeatsMatrix(matrixB);
  
  // Test 6: Contar disponibles
  console.log("\n--- Test 6: Contar asientos disponibles en matriz ---");
  const availableCount = countAvailableSeatsMatrix(matrixB);
  const totalSeats = matrixB.length * matrixB[0].length;
  const occupiedCount = totalSeats - availableCount;
  console.log(`📊 Disponibles: ${availableCount}/${totalSeats}`);
  console.log(`📊 Ocupados: ${occupiedCount}/${totalSeats}`);
  console.log(`📊 Porcentaje ocupado: ${((occupiedCount / totalSeats) * 100).toFixed(2)}%`);
  
  // Test 7: Liberar asiento
  console.log("\n--- Test 7: Liberar un asiento en matriz ---");
  releaseSeatMatrix(matrixB, 1, 1);
  
  // Visualizar estado final de matriz
  console.log("\n--- Estado final de matriz bidimensional ---");
  displaySeatsMatrix(matrixB);
  
  // ========================================
  // PARTE 2: DEMOSTRACIÓN CON ARRAY LINEAL
  // ========================================
  console.log("\n\n═══════════════════════════════════════════════════════");
  console.log("PARTE 2: Representación Lineal (Array 1D con metadata)");
  console.log("═══════════════════════════════════════════════════════\n");
  
  console.log("📋 Inicializando sistema con array lineal...\n");
  
  const cinema = createCinemaHall(8, 10);
  console.log(`✅ Sistema creado: ${cinema.rows} filas × ${cinema.columns} columnas`);
  console.log(`📊 Total de asientos: ${cinema.rows * cinema.columns}`);
  console.log(`📊 Asientos en array: ${cinema.seats.length}\n`);
  
  // Visualizar estado inicial
  console.log("Estado inicial de la sala (array lineal):\n");
  displaySeats(cinema);
  
  // Operaciones con array lineal
  console.log("--- Operaciones con representación lineal ---");
  reserveSeat(cinema, 1, 1);
  reserveSeat(cinema, 1, 2);
  
  console.log("\n--- Verificar disponibilidad ---");
  console.log(`Fila 1, Asiento 3: ${isSeatAvailable(cinema, 1, 3) ? "Available ✅" : "Occupied ❌"}`);
  
  console.log("\n--- Estado final (array lineal) ---");
  displaySeats(cinema);
  
  // ========================================
  // PARTE 3: COMPARACIÓN DE ESTRUCTURAS
  // ========================================
  console.log("\n\n═══════════════════════════════════════════════════════");
  console.log("PARTE 3: Comparación de Representaciones");
  console.log("═══════════════════════════════════════════════════════\n");
  
  console.log("📊 MATRIZ BIDIMENSIONAL (SeatStatus[][])\n");
  console.log("Ventajas:");
  console.log("  ✅ Acceso directo O(1) a cualquier asiento");
  console.log("  ✅ Estructura natural (fila × columna)");
  console.log("  ✅ Fácil visualizar y entender");
  console.log("  ✅ Memoria: ~64 bytes (8×10 booleanos)");
  console.log("\nDesventajas:");
  console.log("  ❌ Requiere conversión de índices (1-based → 0-based)");
  console.log("  ❌ Menos flexible para metadatos adicionales");
  
  console.log("\n📊 ARRAY LINEAL CON METADATA (Seat[])\n");
  console.log("Ventajas:");
  console.log("  ✅ Puede almacenar metadatos (cliente, fecha, etc.)");
  console.log("  ✅ Más flexible para extensiones");
  console.log("  ✅ Facilita iteración sobre reservas");
  console.log("\nDesventajas:");
  console.log("  ❌ Búsqueda O(n) sin índices");
  console.log("  ❌ Más memoria (~200+ bytes por asiento)");
  console.log("  ❌ Redundancia de datos (row, column en cada objeto)");
  
  console.log("\n═══════════════════════════════════════════════════════");
  console.log("✅ Demo completado exitosamente");
  console.log("═══════════════════════════════════════════════════════\n");
};

// Run demo
main();
