# Control de patrimonio

PWA para anotar a fin de mes el saldo de cada cuenta y ver el patrimonio total en euros y su variación.

- Las cuentas se leen de una lista privada que guardas en iCloud: el repositorio no dice qué cuentas tienes ni dónde.
- Sumas y restas en cada importe, con varias divisas por cuenta.
- Interruptor para contar o no la pensión en el total.
- Botón del ojo para ocultar los importes cuando enseñas la app a alguien (se recuerda en el dispositivo).
- Valor de la bolsa calculado desde el libro de operaciones de la app Portfolio.
- Abre y guarda los datos en una nota de texto, por ejemplo en iCloud Drive.
- Funciona sin conexión.

## Datos y sincronización

El repositorio no contiene ningún dato personal. Los saldos se guardan en el navegador de cada dispositivo y se comparten entre dispositivos con el archivo `patrimonio.txt`:

1. **Abrir** antes de anotar, para traer lo último de iCloud Drive.
2. **Guardar** al terminar, reemplazando el archivo. Un punto amarillo avisa de que hay cambios sin guardar.

Al abrir se fusionan los datos: se conserva lo que solo cambió en este dispositivo y, si un dato cambió en los dos sitios, se pregunta cuál usar.

## Lista de cuentas

La primera vez, usa **Abrir** y elige un archivo de texto de iCloud Drive con tus cuentas, por ejemplo `cuentas.txt`:

```
Cuentas
C: Cuenta corriente, cuenta [subtotal]
A: Ahorro [subtotal]
F: Fondos, fondos de inversión, fondo
B: Bolsa, acciones
-: Bolsa no invertido, sin invertir, no invertido [no invertido]
P: Pensión, plan de pensiones, pensiones [pensión]
```

Cada línea: la letra para las abreviaturas de la nota (`C=1200`, o `-` si no tiene), el nombre que se muestra y otros nombres con los que aparece en la nota. Etiquetas opcionales entre corchetes:

- `[pensión]`: se puede dejar fuera del total con el interruptor.
- `[no invertido]`: la parte en coronas danesas de la cuenta de la línea anterior.
- `[subtotal]`: la nota guardada añade una línea con la suma de estas cuentas.
- `[portfolio: Broker + Broker]`: la cuenta muestra «Calcular desde Portfolio» (sin brokers, cuentan todos).

Para las cotizaciones, añade al bloque la línea `Cotizaciones: https://…` con la dirección de tu proxy de Yahoo (la misma que en Portfolio).

La lista se queda en el dispositivo y se escribe al principio de `patrimonio.txt` al guardar, así que los demás dispositivos la reciben al abrir la nota. No cambies el nombre de una cuenta: los saldos guardados van unidos a él. Sin lista, la app muestra cuentas de ejemplo.

## Valor desde Portfolio

En la cuenta con `[portfolio]`, «Calcular desde Portfolio» cuenta las acciones que tenías el último día del mes anotado
(compras menos ventas de los brokers indicados), las valora con el cierre de ese día y las pasa a euros con el cambio
del mismo día. Usa los datos de Portfolio si comparten almacenamiento con esta app (mismo sitio, en el navegador);
si no, el libro de operaciones en CSV que elijas en iCloud Drive, que se recuerda hasta que elijas otro.
Necesita conexión. El efectivo sin invertir no está en el libro y se sigue anotando a mano.

## Instalar en iPhone

Abre la web en Safari y elige Compartir → Añadir a pantalla de inicio.

## Publicar cambios

Todo está en `index.html`. Al cambiar algo, sube el número de `V` en `sw.js` para renovar la copia sin conexión.
