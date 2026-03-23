# Funcionamiento del Sistema de Intercambio de Pokémon

Este documento explica cómo se ha implementado el sistema de intercambio de Pokémon en el backend de la aplicación Pokedex.

## Ruta de API: `POST /api/exchange`

La operación de intercambio permite que dos entrenadores intercambien un Pokémon de forma segura utilizando transacciones de base de datos SQL.

### Lógica de la Operación

El intercambio se realiza siguiendo estos pasos lógicos:

1.  **Recepción de Datos**: El backend recibe los IDs de los dos entrenadores y los IDs de los dos Pokémon que se van a intercambiar (`trainer1Id`, `pokemon1Id`, `trainer2Id`, `pokemon2Id`).
2.  **Inicio de Transacción (`START TRANSACTION`)**: Se abre una transacción para asegurar que todas las operaciones de base de datos se traten como una única unidad atómica.
3.  **Verificación de Propiedad**: Antes de realizar cualquier cambio, se consulta la base de datos para verificar que el Pokémon 1 pertenece realmente al Entrenador 1 y que el Pokémon 2 pertenece al Entrenador 2.
    - Si alguno no pertenece a su entrenador respectivo, se lanza un error.
4.  **Transferencia 1**: Se actualiza el `entrenador_id` del Pokémon 1 para que ahora sea el del Entrenador 2.
5.  **Transferencia 2**: Se actualiza el `entrenador_id` del Pokémon 2 para que ahora sea el del Entrenador 1.
6.  **Confirmación (`COMMIT`)**: Si todos los pasos anteriores se completan sin errores, se ejecutan definitivamente los cambios en la base de datos.
7.  **Reversión en caso de error (`ROLLBACK`)**: Si ocurre cualquier imprevisto (error de red, fallo de validación, error de base de datos), se ejecuta un `ROLLBACK`. Esto garantiza que **ningún cambio** se guarde, dejando la base de datos en su estado original antes de empezar la operación.

### Importancia de la Transacción

El uso de transacciones es crítico en este escenario porque un intercambio consta de dos actualizaciones separadas. Sin una transacción, si el sistema fallara después de transferir el primer Pokémon pero antes del segundo, un entrenador se quedaría con dos Pokémon y el otro con ninguno. La transacción garantiza la **integridad de los datos**.
