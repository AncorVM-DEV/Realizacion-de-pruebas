# Actividad Evaluable UT6A1 – Realización de Pruebas
**Alumno:** Ancor Valentin Martin

En este documento se detallan las pruebas unitarias y funcionales realizadas para la actividad. Todas las pruebas han sido implementadas utilizando Vitest y React Testing Library.

## 1. Tests de Funciones Helper

### Función `titleCase()`
Se añadió un nuevo caso de prueba a los existentes:
- **Test:** Devolver una cadena vacía si la entrada es una cadena vacía.
- **Explicación:** Se verifica que la función maneje correctamente el caso borde de recibir un string vacío, retornando otro string vacío sin errores.

### Función `divide()`
Se implementaron 5 tests para verificar el comportamiento de la función de división:
1. **Tipo de retorno:** Comprobamos que el resultado de una división válida sea de tipo numérico (`number`).
2. **Entrada inválida (String):** Verificamos que si alguno de los argumentos es una cadena de texto (e.g., "hola"), la función retorne `null`.
3. **División exacta:** Comprobamos que `10 / 2` devuelve `5`.
4. **División con decimales:** Comprobamos que `10 / 4` devuelve `2.5`.
5. **División por cero:** Verificamos que la división por cero retorne `null`, evitando resultados como `Infinity`.

### Función `isapple()`
Se comprobaron los siguientes casos para la función que valida si una fruta es una manzana:
1. **Tipo de retorno:** Aseguramos que la función siempre devuelve un valor booleano (`boolean`).
2. **Caso verdadero:** Si la entrada es "manzana", la función devuelve `true`.
3. **Caso falso:** Si la entrada es cualquier otra cosa (e.g., "pera"), la función devuelve `false`.

## 2. Test del Componente `TextBox2`

Se creó el fichero `TextBox2.test.jsx` para probar este componente visual:
1. **Renderizado de la caja:** Comprobamos que el elemento `Box` con el rol "caja" y nombre "es una caja" aparece en el documento.
2. **Renderizado del botón:** Verificamos que el botón para cambiar el color está presente.
3. **Interacción:** Simulamos el clic del usuario en el botón y verificamos que el color del texto cambie de rosa (`rgb(255, 192, 203)`) a negro (`rgb(0, 0, 0)`) y viceversa.

## 3. Test del Componente `FormUsuario`

Se creó el fichero `FormUsuario.test.jsx` para validar el formulario:
1. **Elementos presentes:** Comprobamos que existen en el DOM:
   - El botón de envío ("Submit").
   - El campo de texto (Label "Nombre").
   - La cabecera (h2).
2. **Flujo completo de interacción:**
   - Simulamos que el usuario borra cualquier contenido previo en el input.
   - Simulamos la escritura del nombre "Ancor".
   - Verificamos que el valor del input es "Ancor".
   - Simulamos el clic en el botón de submit.
   - **Verificación final:** Comprobamos que el campo de texto se ha vaciado correctamente, indicando que el formulario se "envió" y reseteó.
