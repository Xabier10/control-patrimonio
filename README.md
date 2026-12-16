# Control de patrimonio

PWA para anotar a fin de mes el saldo de cada cuenta y ver el patrimonio total en euros y su variación.

- Siete cuentas: Cuenta corriente, Fondos, Ahorro, Tarjeta, Bolsa, Bolsa no invertido y Pensión.
- Sumas y restas en cada importe, con varias divisas por cuenta.
- Interruptor para contar o no la pensión en el total.
- Abre y guarda los datos en una nota de texto, por ejemplo en iCloud Drive.
- Funciona sin conexión.

## Datos y sincronización

El repositorio no contiene ningún dato personal. Los saldos se guardan en el navegador de cada dispositivo y se comparten entre dispositivos con el archivo `patrimonio.txt`:

1. **Abrir** antes de anotar, para traer lo último de iCloud Drive.
2. **Guardar** al terminar, reemplazando el archivo. Un punto amarillo avisa de que hay cambios sin guardar.

Al abrir se fusionan los datos: se conserva lo que solo cambió en este dispositivo y, si un dato cambió en los dos sitios, se pregunta cuál usar.

## Instalar en iPhone

Abre la web en Safari y elige Compartir → Añadir a pantalla de inicio.

## Publicar cambios

Todo está en `index.html`. Al cambiar algo, sube el número de `V` en `sw.js` para renovar la copia sin conexión.
