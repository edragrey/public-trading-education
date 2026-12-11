---
title: Qué autoriza realmente tu cartera
module: defi-in-practice
order: 10
summary: Sigue una operación DeFi desde la web hasta la cadena y aprende a leer los permisos que puede dejar activos.
date: 2026-12-11
needs: defi-stablecoins-and-nfts
---

## Sigue las tres capas

Una aplicación DeFi tiene una web, una cartera y uno o varios contratos inteligentes. La web prepara una solicitud. La cartera te muestra qué te piden firmar. La cadena registra la transacción cuando se envía y se confirma. La web puede dejar de funcionar mientras sus contratos siguen existiendo. Una página que parece familiar también puede preparar una solicitud para otro contrato.

La cartera controla las claves. El saldo de tus tokens está en la cadena. Una transacción firmada puede enviar tokens, cambiar un permiso o ejecutar una función de un contrato. Firmar un mensaje también puede dar autorización para una acción posterior. Por ejemplo, un permiso ERC-2612 puede autorizar el gasto de un token ERC-20 aunque, al principio, la cartera solo te pida firmar un mensaje.

## Aprobar el gasto es otra decisión

En Ethereum y otras redes EVM, una aprobación de ERC-20 permite que una dirección concreta transfiera hasta cierta cantidad de un token. La dirección autorizada suele ser un contrato. Aprobar el gasto y hacer el intercambio son acciones distintas. El permiso puede seguir activo al terminar el intercambio, y desconectar la web no lo cambia en la cadena. Revocarlo puede impedir futuros cargos amparados por ese permiso. Las transferencias que ya se confirmaron quedan registradas.

Lee la red, la dirección del token, la dirección autorizada, la cantidad y el plazo, si lo hay. Compáralos con el despliegue que documenta el protocolo para esa red. Un mismo símbolo puede corresponder a contratos diferentes. Un permiso limitado pone un tope a lo que se puede gastar con esa autorización. También importa a quién se lo das y qué otras firmas te piden.

## Pruébalo

Quieres intercambiar 80 unidades de la moneda ficticia USD-A. La cartera muestra una aprobación ilimitada para un contrato que no encuentras en la documentación. La red es la correcta. Anota tres datos que te faltan para juzgar la solicitud.

<details>
<summary>Compara tu respuesta</summary>

Necesitas la dirección exacta del token, verificar la dirección autorizada y entender por qué el permiso supera las 80 unidades del intercambio previsto. La red correcta solo confirma una parte de la solicitud. En este ejercicio, la solicitud queda sin firmar mientras haya diferencias sin aclarar.

</details>

## Compruébalo tú

<details>
<summary>Cierras el navegador después de un intercambio. ¿Qué ocurre con el permiso restante?</summary>

Cerrar el navegador no modifica la autorización guardada en la cadena. Consulta el permiso vigente para ese token, esa dirección y esa red.

</details>

## Fuentes

- [Estándar ERC-20 de Ethereum](https://eips.ethereum.org/EIPS/eip-20)
- [Aprobaciones mediante firma, ERC-2612](https://eips.ethereum.org/EIPS/eip-2612)
- [Guía de Ethereum para revisar y revocar permisos de tokens](https://ethereum.org/guides/how-to-revoke-token-access/)
