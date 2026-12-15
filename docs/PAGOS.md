# Canales de pago para donaciones

Guía para conseguir el enlace de cada canal y ponerlo en el sitio. Todos van en [`assets/js/config.js`](../assets/js/config.js), dentro de `support`. Un canal vacío (`""`) no aparece en el sitio.

## Estado al 15 de diciembre de 2026

| Canal | Estado | Valor en `config.js` |
| --- | --- | --- |
| PayPal | ✅ Activo; verificado con el conector de PayPal el 15-dic-2026 | `support.paypal` = `https://www.paypal.com/paypalme/HUMBERTO0864` |
| Wise | ⏳ Falta tu Wisetag | `support.wise` = `""` |
| Worldcoin (WLD) | ⏳ Falta tu usuario o dirección de World App | `support.worldUsername` = `""`, `support.worldAddress` = `""` |

## PayPal

- El enlace del sitio anterior, `paypal.me/HUMBERTO0864`, abre el perfil **Humberto Oyarzun Valdebenito (@HUMBERTO0864)**, con el botón **Enviar** activo (revisado el 10-dic-2026). El sitio nuevo usa ese mismo enlace.
- Las donaciones llegan aunque no entres a la cuenta, pero para retirarlas al banco tienes que recuperar el acceso a PayPal (el mensaje de verificación no te estaba llegando).
- Si algún día cambias tu enlace de PayPal.Me, reemplázalo en `support.paypal`.

### Verificación con el conector de PayPal (15-dic-2026)

- El conector de PayPal responde y está conectado a tu cuenta personal: es la que tiene los enlaces de pago de GGGFit (coaching mensual, USD 180) y Avava Mask, ambos activos.
- No hay transacciones en los últimos 31 días (16-nov al 15-dic-2026), así que todavía no hay donaciones que revisar.
- No hay un enlace de pago para donaciones: el sitio usa PayPal.Me, que sigue activo con el perfil «Humberto Oyarzun Valdebenito (@HUMBERTO0864)».
- Opción para más adelante: un enlace de pago de PayPal como el de GGGFit muestra «pagar con tarjeta», así que permitiría apoyar sin cuenta PayPal. Esos enlaces llevan montos fijos (por ejemplo, USD 3, 5 y 10 como opciones). Si lo creas, ponlo en `support.paypal`.

## Wise (Wisetag)

Un Wisetag es tu usuario de Wise (con @) y trae un enlace y un código QR para que otras personas con Wise te envíen dinero sin ver tus datos bancarios.

1. En la web de Wise: **Pagos** → **Tu Wisetag** → **Obtener tu Wisetag** (en inglés: *Payments → Your Wisetag → Get your Wisetag*). En la app: en **Inicio**, toca bajo tu foto de perfil y luego **Obtener tu Wisetag**.
2. Revisa que tu Wisetag esté activado y visible para otras personas (*discoverable*).
3. Abre tu Wisetag, copia su enlace y pégalo en `support.wise`.

Ten en cuenta:

- Los Wisetags están disponibles para cuentas personales con datos de cuenta abiertos (tú ya tienes USD y EUR).
- Con el Wisetag solo pueden donar **personas que usan Wise**. Para alguien sin Wise, Wise permite crear un **enlace de pago** (*Get paid by anyone* en la app o *Someone not on Wise* en la web), pero cada enlace lleva un monto, así que sirve mejor para cobros puntuales que para una donación abierta.
- **Nunca** pongas en el sitio tus números de cuenta (USD o EUR): el Wisetag existe justamente para no compartirlos.

## Worldcoin (WLD) con World App

El sitio muestra tu usuario de World App y tu dirección, cada uno con un botón para copiar.

1. En World App, abre tu billetera y entra a la opción para **recibir**. Ahí aparecen tu usuario y la dirección de tu billetera (empieza con `0x`). Los nombres de los menús pueden cambiar entre versiones de la app.
2. Pega el usuario **sin @** en `support.worldUsername`.
3. Pega la dirección completa en `support.worldAddress`. Revisa el primer y el último grupo de caracteres antes de guardar: un error de un solo carácter manda el dinero a otra billetera.

Ten en cuenta:

- Con el usuario solo pueden donar personas que usan World App, y el envío por usuario no está disponible en todos los países.
- Tu dirección es pública por naturaleza (cualquiera puede ver sus movimientos en la cadena). Si prefieres no mostrarla, deja `worldAddress` vacío y usa solo el usuario.
- Quien done desde otra billetera debe enviar por la red **World Chain**. El sitio lo advierte junto a la dirección.

## Después de cambiar algo

1. Guarda `config.js` en GitHub (**Commit changes**).
2. Espera 1 o 2 minutos y abre <https://hoyarzun.github.io/catch-ai/#support> y <https://hoyarzun.github.io/catch-ai/links/>.
3. Prueba cada botón desde tu celular antes de compartirlo.
