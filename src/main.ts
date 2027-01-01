// Cinema Seat Booking System
// Sistema de Reserva de Asientos para Cine
// SOLO ARREGLOS BIDIMENSIONALES - Sin objetos ni clases

// ============================================
// FUNCIONES - SOLO ARREGLOS BIDIMENSIONALES
// ============================================

// Inicializar matriz bidimensional de asientos (8 × 10)
// 0 = disponible, 1 = ocupado
const initializeSeatsMatrix = (rows: number = 8, columns: number = 10): number[][] => {
  return Array.from({ length: rows }, () =>
    Array.from({ length: columns }, () => 0)
  );
};

// Obtener estadísticas: [disponibles, ocupados]
const getSeatStatistics = (matrix: number[][]): number[] => {
  let available = 0;
  let occupied = 0;
  
  matrix.forEach((row: number[]) => {
    row.forEach((seat: number) => {
      if (seat === 0) available++;
      else occupied++;
    });
  });
  
  return [available, occupied];
};

// Visualizar matriz en consola
const displaySeatsMatrix = (matrix: number[][]): void => {
  console.log("\n🎬 Cinema Hall Layout - Matrix Format\n");
  
  const rows = matrix.length;
  const cols = matrix[0]?.length || 0;
  
  // Header con números de columna
  console.log("   " + Array.from({ length: cols }, (_, i) => String(i + 1).padStart(2, " ")).join(""));
  
  // Filas con números de fila
  for (let row = 0; row < rows; row++) {
    const rowDisplay = matrix[row]
      .map((seat: number) => seat === 0 ? " 0" : " 1")
      .join("");
    console.log(`${row + 1} |${rowDisplay} |`);
  }
  
  console.log("\n0 = Available | 1 = Occupied\n");
};

// Visualizar sala en formato visual
const displayCinemaHallVisual = (matrix: number[][]): void => {
  console.log("\n🎬 ESTADO ACTUAL DE LA SALA 🎬\n");
  
  const rows = matrix.length;
  const cols = matrix[0]?.length || 0;
  
  // Header con números de columna
  const columnNumbers = Array.from({ length: cols }, (_, i) => {
    const num = String(i + 1);
    return num.length === 1 ? ` ${num}` : num;
  }).join(" ");
  
  console.log("      " + columnNumbers);
  console.log("    ┌─" + "─ ".repeat(cols - 1) + "─┐");
  
  // Filas con números de fila
  for (let row = 0; row < rows; row++) {
    const rowNumber = String(row + 1).padStart(2, " ");
    const rowDisplay = matrix[row]
      .map((seat: number) => seat === 0 ? "L" : "X")
      .join(" ");
    
    console.log(`  ${rowNumber} │ ${rowDisplay} │`);
  }
  
  console.log("    └─" + "─ ".repeat(cols - 1) + "─┘");
  console.log("\n  L = Libre (disponible) | X = Ocupado (reservado)\n");
};

// Verificar si un asiento está disponible
const isSeatAvailableMatrix = (matrix: number[][], row: number, column: number): boolean => {
  const rowIndex = row - 1;
  const colIndex = column - 1;
  
  if (rowIndex < 0 || rowIndex >= matrix.length || colIndex < 0 || colIndex >= matrix[0].length) {
    return false;
  }
  
  return matrix[rowIndex][colIndex] === 0;
};

// Reservar un asiento
const reserveSeatMatrix = (matrix: number[][], row: number, column: number): { success: boolean; message: string } => {
  if (row < 1 || row > 8 || column < 1 || column > 10) {
    return { success: false, message: "❌ Posición inválida" };
  }
  
  const r = row - 1;
  const c = column - 1;
  
  if (matrix[r][c] === 1) {
    return { success: false, message: "❌ Asiento ya ocupado" };
  }
  
  matrix[r][c] = 1;
  return { 
    success: true, 
    message: `✅ Reserva confirmada - Fila ${row}, Asiento ${column}` 
  };
};

// Liberar un asiento
const releaseSeatMatrix = (matrix: number[][], row: number, column: number): { success: boolean; message: string } => {
  if (row < 1 || row > 8 || column < 1 || column > 10) {
    return { success: false, message: "❌ Posición inválida" };
  }
  
  const r = row - 1;
  const c = column - 1;
  
  if (matrix[r][c] === 0) {
    return { success: false, message: "❌ Asiento no estaba ocupado" };
  }
  
  matrix[r][c] = 0;
  return { 
    success: true, 
    message: `✅ Asiento liberado - Fila ${row}, Asiento ${column}` 
  };
};

// Buscar dos asientos contiguos
const findTwoAdjacentSeatsMatrix = (matrix: number[][]): { success: boolean; message: string } => {
  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[row].length - 1; col++) {
      if (matrix[row][col] === 0 && matrix[row][col + 1] === 0) {
        return {
          success: true,
          message: `✅ Asientos contiguos encontrados - Fila ${row + 1}, Asientos ${col + 1} y ${col + 2}`
        };
      }
    }
  }
  
  const [available, occupied] = getSeatStatistics(matrix);
  if (occupied === 80) {
    return {
      success: false,
      message: "❌ Sala llena - No hay asientos disponibles"
    };
  }
  
  return {
    success: false,
    message: "❌ No hay asientos contiguos disponibles"
  };
};

// ============================================
// PROGRAMA PRINCIPAL (CLI)
// ============================================

const main = (): void => {
  console.log("🎬 SISTEMA DE RESERVA DE ASIENTOS - CINEMAX\n");
  
  // Inicializar sala vacía
  const hall: number[][] = initializeSeatsMatrix(8, 10);
  console.log("✅ Sala inicializada: 8 filas × 10 columnas = 80 asientos\n");
  
  // Mostrar estado inicial
  displayCinemaHallVisual(hall);
  
  // Mostrar estadísticas
  let stats = getSeatStatistics(hall);
  console.log(`📊 Estadísticas: ${stats[0]} disponibles, ${stats[1]} ocupados\n`);
  
  // Reservar algunos asientos
  console.log("🎫 Realizando pruebas de reserva...\n");
  
  // Test 1: Reserva simple
  let result = reserveSeatMatrix(hall, 5, 7);
  console.log(result.message);
  
  // Test 2: Intentar reservar el mismo
  result = reserveSeatMatrix(hall, 5, 7);
  console.log(result.message);
  
  // Test 3: Reserva múltiple
  reserveSeatMatrix(hall, 5, 8);
  reserveSeatMatrix(hall, 5, 9);
  console.log("✅ Reservas adicionales completadas\n");
  
  // Mostrar estado después de reservas
  displayCinemaHallVisual(hall);
  
  // Mostrar estadísticas actualizadas
  stats = getSeatStatistics(hall);
  console.log(`📊 Estadísticas: ${stats[0]} disponibles, ${stats[1]} ocupados\n`);
  
  // Test 4: Buscar contiguos
  const adjacent = findTwoAdjacentSeatsMatrix(hall);
  console.log(adjacent.message + "\n");
};

// Ejecutar solo si estamos en Node.js (no en navegador)
if (typeof window === "undefined") {
  main();
}

// Exportar funciones para uso en web
export { 
  initializeSeatsMatrix, 
  reserveSeatMatrix, 
  releaseSeatMatrix,
  findTwoAdjacentSeatsMatrix,
  getSeatStatistics,
  displaySeatsMatrix,
  displayCinemaHallVisual,
  isSeatAvailableMatrix
};
