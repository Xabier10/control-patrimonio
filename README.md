# Control de patrimonio

PWA para anotar a fin de mes el saldo de cada cuenta y ver el patrimonio total en euros y su variación.

- Siete cuentas: Cuenta corriente, Fondos, Ahorro, Tarjeta, Bolsa, Bolsa no invertido y Pensión.
- Sumas y restas en cada importe, con varias divisas por cuenta.
- Interruptor para contar o no la pensión en el total.
- Importación desde una nota de texto y copia de todos los datos como nota.
- Funciona sin conexión.

## Datos

El repositorio no contiene ningún dato personal. Los saldos se guardan solo en el navegador de cada dispositivo. Usa «Copiar todo como nota» como copia de seguridad.

## Instalar en iPhone

Abre la web en Safari y elige Compartir → Añadir a pantalla de inicio.

## Publicar cambios

Todo está en `index.html`. Al cambiar algo, sube el número de `V` en `sw.js` para renovar la copia sin conexión.
