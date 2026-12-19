/* Real-world game hsqr (H141, the QR code decoder): play-screen text in Spanish. */
PLAY('es', `
@hsqr
h¦Cuenta los módulos de un lado y elévalo al cuadrado para el total. Un byte son 8 bits, con valores de posición 128, 64, 32, 16, 8, 4, 2, 1. Para el tamaño impreso, suma la zona de silencio a ambos lados antes de dividir, y pasa los cm a mm (× 10).
1¦Cuenta los módulos¦El código QR más pequeño, la <b>versión 1</b>, es un cuadrado de <b>21 × 21</b> módulos (los cuadraditos oscuros o claros). ¿Cuántos módulos tiene en total?¦21 × 21 = 441 módulos, y cada uno es un solo bit. No todos llevan el mensaje: algunos forman los cuadros de posición, las líneas de sincronización y los bits de formato.
2¦Versiones más grandes¦Cada versión nueva añade <b>4</b> módulos al lado: <b>n = 17 + 4 × versión</b>, así que la versión 1 tiene 17 + 4 = 21 módulos por lado. ¿Cuántos módulos por lado tiene un código de <b>versión 5</b>?¦n = 17 + 4 × 5 = 17 + 20 = 37, así que un código de versión 5 tiene 37 × 37 = 1369 módulos. El más grande, la versión 40, tiene 17 + 160 = 177 módulos por lado.
3¦De bytes a bits¦Un código de versión 1 con nivel de corrección de errores <b>L</b> guarda <b>19</b> bytes de datos, y <b>1 byte = 8 bits</b>. ¿Cuántos bits de datos son?¦19 × 8 = 152 bits de datos. El código lleva además 7 bytes de corrección de errores, así que 26 bytes = 208 módulos guardan palabras de código; los otros 233 de los 441 módulos son los cuadros de posición, las líneas de sincronización y los bits de formato.
4¦Tres cuadros grandes¦Todo código QR tiene tres grandes <b>cuadros de posición</b>, en tres de sus cuatro esquinas. La cámara de un móvil puede ver el código inclinado, de lado o al revés. ¿Para qué sirven los cuadros de posición?¦Cada cuadro de posición es un dibujo de anillos (oscuro, claro, centro oscuro) que se ve igual desde cualquier dirección, así que la cámara lo encuentra rápido. Los tres muestran dónde está el código, y la cuarta esquina vacía indica hacia dónde está arriba, así que el código se lee en cualquier ángulo.
5¦Una letra en bits¦En modo byte cada letra se guarda como un número: <b>A = 65</b>. Los 8 módulos de un byte tienen valores de posición <b>128, 64, 32, 16, 8, 4, 2, 1</b>, y un módulo oscuro significa 1. ¿Qué 8 bits guardan la A?¦65 = 64 + 1, así que solo las posiciones del 64 y del 1 tienen un 1: 01000001. Las demás son 01000010 = 66 (la letra B), 10000010 = 130 y 00100001 = 33.
6¦Centro tapado¦Una cafetería imprime un dibujo redondo sobre el centro de su código QR y tapa el <b>20 %</b> de los módulos. Los niveles de corrección de errores pueden reconstruir más o menos el <b>7 %</b> (L), el <b>15 %</b> (M), el <b>25 %</b> (Q) o el <b>30 %</b> (H) de un código. ¿Qué niveles se pueden leer todavía?¦Un nivel reconstruye el código solo si puede con más del 20 % tapado: Q (25 %) y H (30 %) pueden, pero L (7 %) y M (15 %) no. El precio de un nivel más alto son más palabras de corrección, así que el mismo mensaje necesita un código más grande.
7¦Tamaño del módulo¦Un código de versión 1 (<b>21</b> módulos de ancho) se imprime con <b>2.9 cm</b> de ancho en total, incluida una <b>zona de silencio</b> en blanco de 4 módulos a cada lado. ¿Cuánto mide de ancho un módulo, en mm?¦Ancho total = 21 + 4 + 4 = 29 módulos, y 2.9 cm = 29 mm, así que cada módulo mide 29 ÷ 29 = 1 mm. Si olvidas la zona de silencio sale 29 ÷ 21 ≈ 1.4 mm, que es demasiado.
8¦¿Código de barras o QR?¦Un código de barras de rayas en un paquete guarda un número de <b>13</b> cifras, mientras que un código QR de tamaño parecido puede guardar unos cientos de letras. ¿Por qué el código QR guarda tanto más?¦Un código de barras guarda datos solo a lo ancho: cada raya es igual de arriba abajo, así que su altura no añade nada. Un código QR es una cuadrícula, así que cada módulo de cada fila y columna es un bit distinto: datos en dos direcciones (2D) en vez de una.
`);
LABELS('es', `
finder square¦cuadro de posición
module¦módulo
version¦versión
1 byte = 8 bits¦1 byte = 8 bits
quiet zone¦zona de silencio
barcode¦código de barras
QR code¦código QR
number of modules¦número de módulos
modules a side¦módulos por lado
data bits¦bits de datos
module width (mm)¦ancho del módulo (mm)
To hold the web address stored in the code¦Guardar la dirección web dentro del código
To find the code and which way is up¦Hallar el código y saber dónde es arriba
To show the error-correction level used¦Mostrar el nivel de corrección de errores
To make the printed code look balanced¦Hacer que el código se vea equilibrado
Only levels L and M¦Solo los niveles L y M
Only levels Q and H¦Solo los niveles Q y H
Only level H¦Solo el nivel H
All four levels: L, M, Q, H¦Los cuatro niveles: L, M, Q, H
Its dark squares are printed in colour¦Sus cuadros oscuros se imprimen en color
Its lines are thinner than a barcode's¦Sus líneas son más finas que las rayas
It stores data both across and down¦Guarda datos a lo ancho y a lo alto
Its finder squares hold extra data¦Sus cuadros de posición guardan más datos
`);
