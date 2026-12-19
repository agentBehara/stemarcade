/* Fraction Splitter (hspf): play-screen text in Spanish. */
PLAY('es', `
@hspf
h¦Busca el x que hace cero el factor, tapa ese factor y pon ese x en todo lo que queda. Antes de empezar, comprueba que el numerador tiene menor grado que el denominador.
1¦Tapa para hallar A¦Divide <b>(5x + 1) ÷ ((x + 1)(x − 1))</b> en A/(x + 1) + B/(x − 1). Tapa el factor <b>(x + 1)</b> y pon <b>x = −1</b> en lo que queda. ¿Cuánto vale <b>A</b>?¦Al tapar (x + 1) queda (5x + 1) ÷ (x − 1). En x = −1 esto da (−5 + 1) ÷ (−1 − 1) = −4 ÷ −2 = 2, así que A = 2.
2¦Tapa para hallar B¦Ahora halla <b>B</b> en la misma división. Tapa <b>(x − 1)</b> y pon <b>x = 1</b> en lo que queda.¦Al tapar (x − 1) queda (5x + 1) ÷ (x + 1). En x = 1 esto da 6 ÷ 2 = 3, así que B = 3. Comprobación: 2(x − 1) + 3(x + 1) = 5x + 1.
3¦Tres piezas¦La máquina divide <b>(2x² − 10x + 6) ÷ ((x − 1)(x − 2)(x + 1))</b> en A/(x − 1) + B/(x − 2) + C/(x + 1). Usa el truco de tapar para hallar <b>B</b>.¦Tapa (x − 2) y pon x = 2 en el resto: (8 − 20 + 6) ÷ ((2 − 1)(2 + 1)) = −6 ÷ 3 = −2. Del mismo modo A = 1 y C = 3.
4¦Factor repetido¦Divide <b>1 ÷ ((x − 1)²(x + 2))</b> en A/(x − 1) + B/(x − 1)² + C/(x + 2). Tapa <b>(x − 1)²</b> y pon <b>x = 1</b>. ¿Cuánto vale <b>B</b>, el número sobre (x − 1)²?¦Al tapar (x − 1)² queda 1 ÷ (x + 2), que vale 1/3 en x = 1. El truco solo da la potencia más alta: C = 1/9 sale de x = −2, y A = −1/9 necesita un paso más, porque A + C = 0.
5¦Primero divide¦<b>(x³ + 2x² + 1) ÷ ((x − 1)(x + 1))</b> tiene un numerador de grado 3 y un denominador de grado 2, así que es impropia. Primero divide: ¿cuál es la <b>parte polinómica</b>?¦El denominador es x² − 1, y x³ + 2x² + 1 = (x + 2)(x² − 1) + (x + 3). Así que la parte polinómica es x + 2, y la fracción propia que sobra es (x + 3) ÷ (x² − 1).
6¦Factor cuadrático¦x² + 1 no se puede factorizar, así que le toca una pieza (Ax + B)/(x² + 1). Divide <b>(5x² − x + 2) ÷ ((x² + 1)(x − 1))</b> en (Ax + B)/(x² + 1) + C/(x − 1). Halla <b>C</b>.¦Tapa (x − 1) y pon x = 1: (5 − 1 + 2) ÷ (1 + 1) = 6 ÷ 2 = 3, así que C = 3. Comparando el resto se obtiene A = 2 y B = 1.
`);
LABELS('es', `
cover¦tapa
what is left¦lo que queda
degree¦grado
divide first¦primero divide
`);
