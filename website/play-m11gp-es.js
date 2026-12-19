/* Maths chapter game m11gp: play-screen text in Spanish. */
PLAY('es', `
@m11gp
h¦Halla a y r = (un término) ÷ (el anterior). Cuenta cuántas veces multiplicas por r. Para una suma que no termina, comprueba primero que |r| < 1 y luego usa a/(1 − r).
1¦Bacterias que se duplican¦<b>500</b> bacterias se duplican cada hora, así que 500, 1000, 2000, … forman una PG. ¿Cuántas bacterias hay después de <b>6 horas</b>?¦En 6 horas el número se duplica 6 veces: 500 × 2⁶ = 500 × 64 = 32000. Es el 7.º término, a₇ = ar⁶.
2¦Valor que baja¦Una moto que vale <b>80000</b> pierde <b>1/4</b> de su valor cada año. ¿Cuánto vale después de <b>2 años</b>?¦Cada año conserva 3/4 de su valor, así que r = 3/4: 80000 × (3/4)² = 80000 × 9/16 = 45000.
3¦Cadena de mensajes¦Una persona envía un mensaje a <b>3</b> amigos, cada uno lo envía a <b>3</b> amigos nuevos, y así sucesivamente. Contando a la primera persona, 1 + 3 + 9 + … tiene <b>6</b> términos. ¿Cuántas personas reciben el mensaje?¦Sₙ = a(rⁿ − 1)/(r − 1) con a = 1, r = 3, n = 6: (3⁶ − 1)/(3 − 1) = 728/2 = 364.
4¦Pelota que rebota¦Se deja caer una pelota desde <b>9 m</b>. Cada rebote sube hasta <b>2/3</b> de la altura anterior. ¿Qué distancia total, subiendo y bajando, recorre hasta pararse?¦Baja 9 m y luego cada rebote sube y baja: 2 × (6 + 4 + 8/3 + …) = 2 × 6/(1 − 2/3) = 2 × 18 = 36. Total = 9 + 36 = 45 m.
5¦¿Suma finita?¦¿Qué serie geométrica sin fin tiene una suma <b>finita</b>?¦Una PG infinita tiene suma solo si −1 < r < 1. En 8 + 4 + 2 + 1 + …, r = 1/2 y la suma es 8/(1 − 1/2) = 16. Las otras tienen r = 2, r = 1 y r = −1.
6¦Media geométrica¦Pon un número entre <b>4</b> y <b>16</b> de modo que los tres números formen una PG. ¿Cuál es?¦G = √(4 × 16) = √64 = 8. Comprobación: 4, 8, 16 tiene razón común 2.
7¦MA y MG¦Para dos números positivos <b>distintos</b>, ¿cómo se comparan su media aritmética (MA) y su media geométrica (MG)?¦MA − MG = (a + b)/2 − √(ab) = (√a − √b)²/2, que es positivo cuando a ≠ b. Para 4 y 16: MA = 10 y MG = 8.
8¦Péndulo que oscila¦Un péndulo recorre <b>30 cm</b> en su primera oscilación, y cada oscilación mide <b>0.9</b> veces la anterior. ¿Qué distancia total recorre al final?¦S∞ = a/(1 − r) = 30/(1 − 0.9) = 30/0.1 = 300 cm.
`);
LABELS('es', `
bacteria after 6 hours¦bacterias tras 6 horas
value after 2 years¦valor tras 2 años
people reached¦personas alcanzadas
total bounce distance (m)¦distancia total de los rebotes (m)
geometric mean¦media geométrica
total swing (cm)¦oscilación total (cm)
AM is always greater than GM¦La MA siempre es mayor que la MG
GM is always greater than AM¦La MG siempre es mayor que la MA
The two are always equal¦Las dos son siempre iguales
It depends on the numbers¦Depende de los números
AM¦MA
GM¦MG
`);
