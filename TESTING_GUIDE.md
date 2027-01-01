# Cinema Seat Booking System - Guía de Pruebas y Ejemplos

## Casos de Prueba Implementados en `main.ts`

El archivo principal incluye un demo completo que prueba todas las funcionalidades:

### Test 1: Reservar Asientos Individuales
```typescript
reserveSeat(cinema, 1, 1);  // Fila 1, Asiento 1
reserveSeat(cinema, 1, 2);  // Fila 1, Asiento 2
reserveSeat(cinema, 2, 5);  // Fila 2, Asiento 5
```

**Resultado esperado**: ✅ Todas las reservas son exitosas

---

### Test 2: Consultar Disponibilidad de Asientos
```typescript
console.log(isSeatAvailable(cinema, 1, 3)); // true (disponible)
console.log(isSeatAvailable(cinema, 1, 1)); // false (ocupado)
```

**Resultado esperado**: Ambas consultas retornan el estado correcto

---

### Test 3: Listar Asientos Disponibles en una Fila
```typescript
const availableInRow1 = getAvailableSeatsInRow(cinema, 1);
// [3, 4, 5, 6, 7, 8, 9, 10]
```

**Resultado esperado**: Lista ordenada de asientos disponibles en la fila

---

### Test 4: Encontrar Dos Asientos Contiguos
```typescript
const twoSeats = findTwoAdjacentSeats(cinema);
// { row: 1, columns: [3, 4] }
```

**Resultado esperado**: Primer par de asientos contiguos disponibles

---

### Test 5: Reservar Dos Asientos Contiguos Automáticamente
```typescript
reserveTwoAdjacentSeats(cinema);
```

**Resultado esperado**: Los dos asientos se reservan automáticamente

---

### Test 6: Evitar Reservas Duplicadas
```typescript
reserveSeat(cinema, 1, 1); // Ya está reservado
```

**Resultado esperado**: ❌ Falla con mensaje "Seat already reserved"

---

### Test 7: Liberar un Asiento
```typescript
releaseSeat(cinema, 1, 1);
```

**Resultado esperado**: ✅ Asiento liberado y vuelve a estar disponible

---

### Test 8: Validar Posiciones Inválidas
```typescript
reserveSeat(cinema, 9, 1); // Fila 9 no existe
```

**Resultado esperado**: ❌ Falla con mensaje "Invalid position"

---

## Escenarios de Uso del Mundo Real

### Escenario 1: Compra de Entrada Individual
```typescript
const cinema = createCinemaHall(8, 10);

if (isSeatAvailable(cinema, 3, 5)) {
  const success = reserveSeat(cinema, 3, 5);
  if (success) {
    console.log("✅ Entrada vendida!");
  }
} else {
  console.log("❌ Ese asiento no está disponible");
}
```

### Escenario 2: Reserva para Pareja
```typescript
const cinema = createCinemaHall(8, 10);

const pair = findTwoAdjacentSeats(cinema);
if (pair) {
  reserveTwoAdjacentSeats(cinema);
  console.log(`✅ Pareja reservada en Fila ${pair.row}, Asientos ${pair.columns[0]} y ${pair.columns[1]}`);
} else {
  console.log("❌ No hay dos asientos contiguos disponibles");
}
```

### Escenario 3: Reporte de Disponibilidad
```typescript
const cinema = createCinemaHall(8, 10);

// Hacer algunas reservas
reserveSeat(cinema, 1, 1);
reserveSeat(cinema, 1, 2);
reserveSeat(cinema, 2, 5);

// Mostrar estadísticas
const total = cinema.rows * cinema.columns;
const available = countAvailableSeats(cinema);
const occupied = total - available;
const occupancyRate = ((occupied / total) * 100).toFixed(2);

console.log(`📊 Estadísticas de la sala:`);
console.log(`   Total de asientos: ${total}`);
console.log(`   Asientos disponibles: ${available}`);
console.log(`   Asientos ocupados: ${occupied}`);
console.log(`   Porcentaje de ocupación: ${occupancyRate}%`);
```

### Escenario 4: Cancelación de Entrada
```typescript
const cinema = createCinemaHall(8, 10);

// Realizar una reserva
reserveSeat(cinema, 5, 7);

// Después, cancelar la reserva
releaseSeat(cinema, 5, 7);
console.log("✅ Entrada cancelada, asiento disponible nuevamente");
```

### Escenario 5: Búsqueda de Asientos en Fila Específica
```typescript
const cinema = createCinemaHall(8, 10);

// Hacer algunas reservas dispersas
reserveSeat(cinema, 3, 1);
reserveSeat(cinema, 3, 3);
reserveSeat(cinema, 3, 4);
reserveSeat(cinema, 3, 8);

// Buscar disponibles en fila 3
const available = getAvailableSeatsInRow(cinema, 3);
console.log(`Asientos disponibles en Fila 3: ${available.join(", ")}`);
// Resultado: [2, 5, 6, 7, 9, 10]
```

---

## Output del Demo Completo

Cuando ejecutas `npm run console`, verás:

```
🎬 Cinema Seat Booking System Demo

🎬 Cinema Hall Layout (8 rows × 10 seats)

    1 2 3 4 5 6 7 8 910
1 | . . . . . . . . . . |
2 | . . . . . . . . . . |
3 | . . . . . . . . . . |
4 | . . . . . . . . . . |
5 | . . . . . . . . . . |
6 | . . . . . . . . . . |
7 | . . . . . . . . . . |
8 | . . . . . . . . . . |

. = Available | X = Occupied

📊 Available seats: 80/80

--- Test 1: Reserve single seats ---
✅ Seat reserved: Row 1, Seat 1
✅ Seat reserved: Row 1, Seat 2
✅ Seat reserved: Row 2, Seat 5

[... más resultados de pruebas ...]

📊 Available seats: 76/80
```

---

## Pruebas Adicionales que Puedes Ejecutar

### Prueba de Estrés: Reservar Todos los Asientos
```typescript
const cinema = createCinemaHall(8, 10);

let reservedCount = 0;
for (let row = 1; row <= 8; row++) {
  for (let col = 1; col <= 10; col++) {
    if (reserveSeat(cinema, row, col)) {
      reservedCount++;
    }
  }
}

console.log(`Reservados: ${reservedCount}/${80}`);
console.log(`Disponibles: ${countAvailableSeats(cinema)}`);
```

### Prueba: Patron de Ocupación Específico
```typescript
const cinema = createCinemaHall(8, 10);

// Ocupar un patrón de tablero de ajedrez
for (let row = 1; row <= 8; row++) {
  for (let col = 1; col <= 10; col++) {
    if ((row + col) % 2 === 0) {
      reserveSeat(cinema, row, col);
    }
  }
}

displaySeats(cinema);
console.log(`Disponibles: ${countAvailableSeats(cinema)}`); // Debería ser 40
```

### Prueba: Búsqueda Exhaustiva de Parejas
```typescript
const cinema = createCinemaHall(8, 10);

let pairCount = 0;
while (true) {
  if (reserveTwoAdjacentSeats(cinema)) {
    pairCount++;
  } else {
    break;
  }
}

console.log(`Parejas reservadas: ${pairCount}`);
console.log(`Disponibles: ${countAvailableSeats(cinema)}`);
displaySeats(cinema);
```

---

## Validaciones a Verificar

✅ **No se permite reservar fuera de rango**
```typescript
reserveSeat(cinema, 0, 5);    // Row 0 - Inválido
reserveSeat(cinema, 9, 5);    // Row 9 - Inválido
reserveSeat(cinema, 5, 0);    // Column 0 - Inválido
reserveSeat(cinema, 5, 11);   // Column 11 - Inválido
```

✅ **No se permite liberar asientos disponibles**
```typescript
const cinema = createCinemaHall(8, 10);
releaseSeat(cinema, 1, 1); // Asiento ya está disponible
```

✅ **No se permite reservar asientos ocupados**
```typescript
const cinema = createCinemaHall(8, 10);
reserveSeat(cinema, 1, 1);
reserveSeat(cinema, 1, 1); // Intento duplicado
```

✅ **El conteo de asientos es correcto**
```typescript
const cinema = createCinemaHall(8, 10);
reserveSeat(cinema, 1, 1);
reserveSeat(cinema, 2, 2);
console.log(countAvailableSeats(cinema)); // Debe ser 78
```

---

## Cómo Crear Tus Propias Pruebas

1. Edita `src/main.ts` y reemplaza la función `main()` con tus pruebas
2. Ejecuta `npm run console` para ver los resultados
3. O ejecuta `npm run typecheck` para validar tipos sin ejecutar

Ejemplo:
```typescript
const main = (): void => {
  const cinema = createCinemaHall(8, 10);
  
  // Tus pruebas aquí
  console.log("Tu prueba personalizada");
  
  displaySeats(cinema);
};

main();
```

---

## Checklist de Funcionalidades

- [x] ✅ Crear sala de cine (8 × 10)
- [x] ✅ Mostrar estado de asientos (ASCII art)
- [x] ✅ Consultar disponibilidad de asiento
- [x] ✅ Validar posiciones
- [x] ✅ Reservar asiento individual
- [x] ✅ Liberar asiento
- [x] ✅ Contar asientos disponibles
- [x] ✅ Listar asientos disponibles en fila
- [x] ✅ Encontrar dos asientos contiguos
- [x] ✅ Reservar dos asientos contiguos automáticamente
- [x] ✅ Prevenir reservas duplicadas
- [x] ✅ TypeScript con tipos estrictos
- [x] ✅ Documentación completa
- [x] ✅ Demo funcional
