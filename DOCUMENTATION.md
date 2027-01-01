# Cinema Seat Booking System - Documentación Técnica

## Descripción General

Sistema de Reserva de Asientos para Cine implementado en TypeScript mediante una interfaz de línea de comandos (CLI). El sistema automatiza la gestión de reservas para una sala de cine con capacidad de 80 personas, distribuidas en 8 filas × 10 asientos por fila.

## Características Implementadas

### 1. **Representación de la Sala**
- Matriz bidimensional de 8 × 10 (80 asientos total)
- Identificación clara de filas (1-8) y asientos (1-10)
- Estructura tipada con TypeScript para máxima seguridad

### 2. **Gestión de Estados**
- **Available**: Asiento disponible para reservar
- **Occupied**: Asiento reservado

### 3. **Funcionalidades Principales**

#### `createCinemaHall(rows: number, columns: number): CinemaSeatBookingSystem`
Inicializa la sala de cine con todas las dimensiones y asientos disponibles.

```typescript
const cinema = createCinemaHall(8, 10);
```

#### `displaySeats(cinema: CinemaSeatBookingSystem): void`
Visualiza el estado actual de todos los asientos en formato ASCII.
- `.` = Disponible
- `X` = Ocupado

#### `isValidPosition(cinema, row, column): boolean`
Valida que la posición de fila y asiento sea válida (dentro de los límites de la sala).

#### `isSeatAvailable(cinema, row, column): boolean`
Consulta si un asiento específico está disponible.

```typescript
if (isSeatAvailable(cinema, 2, 5)) {
  console.log("Asiento disponible");
}
```

#### `reserveSeat(cinema, row, column): boolean`
Reserva un asiento específico. Evita:
- Posiciones inválidas
- Reservas duplicadas
- Reservas fuera de límites

Retorna `true` si la reserva fue exitosa, `false` en caso contrario.

```typescript
const success = reserveSeat(cinema, 3, 7);
```

#### `releaseSeat(cinema, row, column): boolean`
Libera un asiento reservado, dejándolo disponible nuevamente.

```typescript
const success = releaseSeat(cinema, 3, 7);
```

#### `countAvailableSeats(cinema): number`
Contabiliza la cantidad total de asientos disponibles.

```typescript
const available = countAvailableSeats(cinema); // 76
```

#### `getAvailableSeatsInRow(cinema, row): number[]`
Obtiene un array con los números de asientos disponibles en una fila específica.

```typescript
const seats = getAvailableSeatsInRow(cinema, 1); // [5, 6, 7, 8, 9, 10]
```

#### `findTwoAdjacentSeats(cinema): { row: number; columns: [number, number] } | null`
Busca el primer par de asientos contiguos disponibles en la misma fila.

Retorna un objeto con:
- `row`: Número de fila
- `columns`: Array con los dos números de asiento

```typescript
const pair = findTwoAdjacentSeats(cinema);
// { row: 2, columns: [6, 7] }
```

#### `reserveTwoAdjacentSeats(cinema): boolean`
Reserva automáticamente el primer par de asientos contiguos disponibles.

```typescript
const success = reserveTwoAdjacentSeats(cinema);
```

## Tipos de Datos (TypeScript)

```typescript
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
```

## Ejemplo de Uso Completo

```typescript
// 1. Crear la sala
const cinema = createCinemaHall(8, 10);

// 2. Mostrar estado inicial
displaySeats(cinema);

// 3. Verificar asientos disponibles
console.log(`Disponibles: ${countAvailableSeats(cinema)}`);

// 4. Reservar asientos individuales
reserveSeat(cinema, 1, 1);
reserveSeat(cinema, 1, 2);

// 5. Consultar disponibilidad
if (isSeatAvailable(cinema, 2, 5)) {
  reserveSeat(cinema, 2, 5);
}

// 6. Ver asientos disponibles en una fila
const available = getAvailableSeatsInRow(cinema, 1);
console.log(`Disponibles en fila 1: ${available.join(", ")}`);

// 7. Buscar dos asientos contiguos
const pair = findTwoAdjacentSeats(cinema);
if (pair) {
  console.log(`Pareja encontrada: Fila ${pair.row}, Asientos ${pair.columns}`);
}

// 8. Liberar un asiento
releaseSeat(cinema, 1, 1);

// 9. Mostrar estado final
displaySeats(cinema);
```

## Validaciones Implementadas

✅ **Posiciones válidas**: Solo permite filas 1-8 y asientos 1-10
✅ **Evita duplicados**: No permite reservar asientos ya ocupados
✅ **Estados correctos**: Valida transiciones de estado (disponible ↔ ocupado)
✅ **Seguridad de tipos**: TypeScript strict mode garantiza tipado correcto

## Tecnologías Utilizadas

- **TypeScript 5.6**: Lenguaje con tipos estáticos
- **Node.js**: Entorno de ejecución
- **TSX**: Ejecutor directo de archivos TypeScript
- **Git/GitHub**: Control de versiones

## Cómo Ejecutar

### Ejecutar el Demo
```bash
npm run console
```

### Validar TypeScript
```bash
npm run typecheck
```

### Desarrollar (Hot reload)
```bash
npm run start
```

### Compilar para Producción
```bash
npm run build
```

## Estructura del Proyecto

```
src/
├── main.ts              # Sistema de reserva de asientos
├── style.css            # Estilos (para web)
└── vite-env.d.ts        # Tipos de Vite

index.html              # Shell HTML (para web)
package.json            # Configuración del proyecto
tsconfig.json           # Configuración de TypeScript
vite.config.ts          # Configuración de Vite
```

## Buenas Prácticas Implementadas

1. **Tipado Fuerte**: Todas las funciones tienen tipos explícitos
2. **Validación Robusta**: Cada operación valida entradas
3. **Código Limpio**: Funciones pequeñas y enfocadas
4. **Documentación Inline**: Comentarios claros donde es necesario
5. **Sin Dependencias Innecesarias**: Código puro sin librerías externas
6. **Inmutabilidad**: Propiedades readonly donde aplique
7. **Manejo de Errores**: Validación completa de casos edge
8. **Modularidad**: Fácil de extender y mantener

## Futuras Ampliaciones

El sistema está diseñado para facilitar las siguientes mejoras:

- 🔐 **Autenticación**: Sistema de usuarios y login
- 💾 **Persistencia**: Guardar estado en base de datos
- 🌐 **API REST**: Exponer funcionalidades mediante endpoints HTTP
- 🎨 **Interfaz Gráfica**: Mapa interactivo de asientos
- 💳 **Pagos**: Integración con sistemas de pago
- 📧 **Notificaciones**: Confirmaciones por email
- 📊 **Reportes**: Análisis de ocupación y ganancias
- 🔄 **Sincronización**: Reservas en tiempo real

## Consideraciones de Rendimiento

- ⚡ Operaciones en O(n) o mejor
- 💾 Uso eficiente de memoria
- ✅ Sin llamadas externas ni I/O bloqueante
- 🚀 Pronto para escalar a miles de asientos

## Licencia

Proyecto de educación para 4Geeks Academy

## Autor

Sistema desarrollado como parte del Coding Bootcamp de 4Geeks Academy
