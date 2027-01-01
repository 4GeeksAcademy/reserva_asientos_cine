# Cinema Seat Booking System - Arquitectura y Diseño

## 1. Visión General del Sistema

```
┌─────────────────────────────────────────────────────────┐
│          Cinema Seat Booking System                      │
│  (Sistema de Reserva de Asientos para Cine)             │
└─────────────────────────────────────────────────────────┘
              │
              └─→ TypeScript CLI
                     │
                     ├─→ Gestión de Sala (8×10)
                     ├─→ Gestión de Reservas
                     ├─→ Validación de Datos
                     ├─→ Visualización ASCII
                     └─→ Reportes
```

## 2. Estructuras de Datos

### 2.1 Tipos Principales

```typescript
type SeatStatus = "available" | "occupied";
```

**Valores posibles:**
- `"available"`: Asiento disponible para reservar
- `"occupied"`: Asiento ya reservado

**Ventajas del tipo union:**
- ✅ Previene estados inválidos
- ✅ Autocompletar en IDE
- ✅ Type-safe (seguro de tipos)

### 2.2 Interfaz Seat (Asiento)

```typescript
interface Seat {
  row: number;        // Fila: 1-8
  column: number;     // Columna/Asiento: 1-10
  status: SeatStatus; // Estado: available | occupied
}
```

**Ejemplo de instancia:**
```typescript
{
  row: 3,
  column: 7,
  status: "available"
}
```

### 2.3 Interfaz CinemaSeatBookingSystem

```typescript
interface CinemaSeatBookingSystem {
  readonly rows: number;     // 8 (inmutable)
  readonly columns: number;  // 10 (inmutable)
  seats: Seat[];            // Array mutable de asientos
}
```

**Ejemplo de instancia:**
```typescript
{
  rows: 8,
  columns: 10,
  seats: [
    { row: 1, column: 1, status: "available" },
    { row: 1, column: 2, status: "available" },
    // ... 78 asientos más
  ]
}
```

## 3. Arquitectura de Funciones

```
┌─────────────────────────────────────────────────────────────┐
│                    LAYER 1: CORE                             │
│              (Inicialización y Datos)                        │
│  createCinemaHall() → CinemaSeatBookingSystem                │
└─────────────────────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────────────────────┐
│                  LAYER 2: VALIDATION                         │
│              (Verificación de Entradas)                      │
│  isValidPosition()                                           │
│  isValidSeatStatus()                                         │
└─────────────────────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────────────────────┐
│                  LAYER 3: QUERIES                            │
│            (Lectura de Información)                          │
│  isSeatAvailable()        → boolean                          │
│  countAvailableSeats()    → number                           │
│  getAvailableSeatsInRow() → number[]                         │
│  findTwoAdjacentSeats()   → Pair | null                      │
└─────────────────────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────────────────────┐
│                  LAYER 4: MUTATIONS                          │
│            (Modificación de Estado)                          │
│  reserveSeat()           → boolean                           │
│  releaseSeat()           → boolean                           │
│  reserveTwoAdjacentSeats() → boolean                         │
└─────────────────────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────────────────────┐
│                  LAYER 5: PRESENTATION                       │
│              (Visualización de Datos)                        │
│  displaySeats()                                              │
└─────────────────────────────────────────────────────────────┘
```

## 4. Flujo de Datos para Reservar un Asiento

```
Usuario solicita reserva
       │
       ↓
reserveSeat(cinema, row, col)
       │
       ├─→ isValidPosition(row, col) ?
       │    No  → ❌ Retorna false
       │    Sí  → ↓
       │
       ├─→ Buscar asiento en cinema.seats
       │    No existe → ❌ Retorna false
       │    Existe   → ↓
       │
       ├─→ Status == "occupied" ?
       │    Sí  → ❌ Retorna false
       │    No  → ↓
       │
       ├─→ Cambiar status a "occupied"
       │
       └─→ ✅ Retorna true
```

## 5. Características de Diseño

### 5.1 Principios SOLID Implementados

**Single Responsibility (S):**
- Cada función hace una cosa bien
- `reserveSeat()` solo reserva
- `isValidPosition()` solo valida
- `displaySeats()` solo visualiza

**Open/Closed (O):**
- Fácil agregar nuevas funcionalidades
- No necesita modificar código existente
- Sistema extensible

**Liskov Substitution (L):**
- Tipos correctamente definidos
- No hay comportamientos inesperados

**Interface Segregation (I):**
- Interfaces mínimas y específicas
- No expone innecesariamente

**Dependency Inversion (D):**
- Las funciones no dependen de detalles
- Dependen de abstracciones (interfaces)

### 5.2 Patterns Utilizados

**Factory Pattern:**
```typescript
const createCinemaHall = (rows, columns): CinemaSeatBookingSystem
```

**Command Pattern:**
```typescript
reserveSeat()      // Command que modifica estado
releaseSeat()      // Command que deshace
```

**Query Pattern:**
```typescript
isSeatAvailable()  // Query sin efectos
countAvailableSeats() // Query sin efectos
```

**Strategy Pattern:**
```typescript
findTwoAdjacentSeats()    // Estrategia para buscar
reserveTwoAdjacentSeats() // Usa la estrategia anterior
```

## 6. Complejidad Algorítmica

| Operación | Complejidad | Optimización |
|-----------|-------------|--------------|
| `createCinemaHall()` | O(rows × cols) = O(80) | Lineal, aceptable |
| `isSeatAvailable()` | O(n) donde n=80 | Podría ser O(1) con Map |
| `isValidPosition()` | O(1) | Constante |
| `reserveSeat()` | O(n) | Lineal |
| `countAvailableSeats()` | O(n) | Lineal, acepto |
| `getAvailableSeatsInRow()` | O(n) | Lineal, bien |
| `findTwoAdjacentSeats()` | O(rows × cols) = O(80) | Lineal |
| `displaySeats()` | O(rows × cols) | Solo visualización |

### 6.1 Posibles Optimizaciones

Para millones de asientos:

```typescript
// Usar Map en lugar de Array
interface OptimizedCinema {
  seatMap: Map<string, SeatStatus>; // key: "1-1" = row-col
  availableCount: number;
}

// Complejidad mejorada:
// isSeatAvailable(): O(1)
// countAvailableSeats(): O(1)
// reserveSeat(): O(1)
```

## 7. Flujo de la Aplicación (main.ts)

```
main()
  │
  ├─→ createCinemaHall(8, 10)
  │    Crea 80 asientos disponibles
  │
  ├─→ displaySeats()
  │    Visualiza estado inicial (80 puntos)
  │
  ├─→ TEST 1: Reservar asientos individuales
  │    reserveSeat(1,1), reserveSeat(1,2), reserveSeat(2,5)
  │
  ├─→ TEST 2: Consultar disponibilidad
  │    isSeatAvailable(1,3) → true
  │    isSeatAvailable(1,1) → false
  │
  ├─→ TEST 3: Listar asientos disponibles en fila
  │    getAvailableSeatsInRow(1) → [3,4,5,6,7,8,9,10]
  │
  ├─→ TEST 4: Encontrar dos asientos contiguos
  │    findTwoAdjacentSeats() → {row:1, columns:[3,4]}
  │
  ├─→ TEST 5: Reservar dos contiguos
  │    reserveTwoAdjacentSeats()
  │
  ├─→ TEST 6: Evitar duplicados
  │    reserveSeat(1,1) → Falla (ya ocupado)
  │
  ├─→ TEST 7: Liberar asiento
  │    releaseSeat(1,1) → Éxito
  │
  ├─→ TEST 8: Validar límites
  │    reserveSeat(9,1) → Falla (fuera de rango)
  │
  └─→ displaySeats()
      Visualiza estado final (76 puntos, 4 X's)
```

## 8. Manejo de Errores

El sistema valida en cada paso:

```typescript
reserveSeat(cinema, row, col)
  ├─ ❌ Posición inválida → Retorna false, muestra mensaje
  ├─ ❌ Asiento ocupado → Retorna false, muestra mensaje
  ├─ ❌ Asiento no encontrado → Retorna false, muestra mensaje
  └─ ✅ Éxito → Retorna true, muestra confirmación
```

**No lanza excepciones**, retorna `boolean` para control explícito.

## 9. Seguridad de Tipos (TypeScript)

```typescript
// ✅ Correcto: compilará
const cinema = createCinemaHall(8, 10);
reserveSeat(cinema, 1, 5);

// ❌ Incorrecto: error en compilación
reserveSeat(cinema, "1", "5"); // Tipos incorrectos
reserveSeat(cinema, 1);         // Parámetro faltante
```

Con `strict: true` en tsconfig.json:
- ✅ Todas las variables deben estar tipadas
- ✅ No hay `any` implícito
- ✅ `null` y `undefined` están controlados
- ✅ Todas las propiedades deben inicializarse

## 10. Escalabilidad

### Actual (CLI)
- 1 teatro, 1 sala, 80 asientos
- Perfecto para prototipo
- ~200 líneas de código
- Ejecución local

### Futuro: Expandible a
- Múltiples teatros/salas
- Millones de asientos
- Base de datos persistente
- API REST distribuida
- Interfaz web interactiva
- Procesamiento en tiempo real

### Estrategia de Evolución

```
Fase 1 (Actual)   → CLI TypeScript + Array
Fase 2            → API Express + Base de datos
Fase 3            → Web UI + Real-time updates
Fase 4            → Microservicios + Escalado
```

## 11. Testing

El archivo `TESTING_GUIDE.md` incluye:
- 8 casos de prueba principales
- 5 escenarios del mundo real
- Pruebas de validación
- Pruebas de estrés

## 12. Diagrama de Estados de Asiento

```
┌───────────────────────────────────┐
│                                   │
│  AVAILABLE (disponible)           │
│  ----→ usuario reserva            │
│        │                          │
│        ↓                          │
│  OCCUPIED (ocupado)               │
│  ----→ usuario cancela            │
│        │                          │
│        ↓                          │
│  AVAILABLE (disponible)           │
│                                   │
└───────────────────────────────────┘
```

## 13. Consideraciones Finales

✅ **Código Limpio**: Fácil de leer y mantener
✅ **Bien Tipado**: TypeScript strict mode
✅ **Validado**: Todas las entradas se validan
✅ **Documentado**: Comentarios y documentación clara
✅ **Extensible**: Fácil agregar nuevas funcionalidades
✅ **Eficiente**: O(n) es aceptable para 80 asientos
✅ **Robusto**: Manejo de errores completo
✅ **Sin Dependencias**: Código puro, sin librerías externas

---

**Última actualización**: 2025-01-01
**Versión**: 1.0.0
**Status**: Completado y funcional ✅
