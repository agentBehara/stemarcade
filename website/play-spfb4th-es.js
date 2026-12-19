/* Real-world game spfb4th (H183, fourth-down decision): play-screen text in Spanish. */
PLAY('es', `
@spfb4th
h¦Multiplica cada probabilidad por su valor y suma. Un valor bajo cero (una pérdida) hace negativa esa parte. Para la probabilidad de equilibrio, escribe EV(go) como 4.5p − 1.5 y resuelve 4.5p − 1.5 = 0.2.
1¦¿Ir por ello?¦Cuarto down y 2 en la yarda 30 del rival. Ir por ello sale bien con probabilidad <b>0.5</b> y entonces vale <b>+3.0</b> puntos esperados; si falla, el rival recibe el balón, lo que vale <b>−1.5</b>. Halla el valor esperado de ir por ello.¦EV = 0.5 × 3.0 + 0.5 × (−1.5) = 1.5 − 0.75 = 0.75 puntos esperados.
2¦El gol de campo¦Desde el mismo lugar, el pateador acierta el gol de campo con probabilidad <b>0.4</b> por <b>3</b> puntos. Un fallo da el balón al rival, lo que vale <b>−1.0</b>. Halla el valor esperado de patear.¦EV = 0.4 × 3 + 0.6 × (−1.0) = 1.2 − 0.6 = 0.6 puntos esperados.
3¦Probabilidad de equilibrio¦Un despeje (punt) vale <b>0.2</b> puntos esperados. Ir por ello con probabilidad p vale <b>p × 3.0 + (1 − p) × (−1.5)</b>. ¿Cuál es la menor probabilidad entera, en %, con la que ir por ello es mejor que despejar?¦EV(go) = 3.0p − 1.5 + 1.5p = 4.5p − 1.5. Ir es mejor cuando 4.5p − 1.5 > 0.2, así que p > 1.7 ÷ 4.5 ≈ 0.378. El menor porcentaje entero por encima de 37.8 % es 38 %.
4¦Toma la decisión¦En cuarto y 2, ir por ello vale <b>0.75</b>, el gol de campo <b>0.6</b> y el despeje <b>0.2</b> puntos esperados. ¿Qué decisión tiene el mayor valor esperado?¦0.75 > 0.6 > 0.2, así que ir por ello tiene el mayor valor esperado. En muchos cuartos downs así gana más puntos en promedio.
5¦Cuarto y largo¦Ahora es cuarto y <b>8</b> desde el mismo lugar. Ir por ello sale bien con probabilidad de solo <b>0.3</b> (entonces vale <b>+3.0</b>) y si no, falla (vale <b>−1.5</b>). Halla el valor esperado de ir por ello.¦EV = 0.3 × 3.0 + 0.7 × (−1.5) = 0.9 − 1.05 = −0.15 puntos esperados: bajo cero, así que en promedio esta decisión cuesta puntos.
6¦La nueva mejor decisión¦En cuarto y 8: ir por ello vale <b>−0.15</b>, el gol de campo sigue valiendo <b>0.6</b> y el despeje <b>0.2</b>. ¿Cuál es ahora la mejor decisión?¦Ahora 0.6 > 0.2 > −0.15, así que el gol de campo tiene el mayor valor esperado. La mejor decisión depende de la distancia que falta.
7¦En una temporada¦Un entrenador afronta <b>20</b> decisiones de cuarto y 2 como la primera en una temporada. ¿Cuántos puntos extra gana en promedio ir por ello (<b>0.75</b> cada vez) frente a despejar (<b>0.2</b> cada vez)?¦Cada decisión gana 0.75 − 0.2 = 0.55 puntos esperados, así que en 20 decisiones: 0.55 × 20 = 11 puntos extra en promedio.
8¦¿Por qué aún despejar?¦Ir por ello tiene el mayor valor esperado, pero a veces los entrenadores aún despejan. ¿Cuál es la mejor razón?¦El valor esperado es un promedio sobre muchos partidos. Al final de un partido igualado un solo fallo puede decidir el resultado, así que el marcador y el tiempo restante pueden hacer más sensata la opción segura.
`);
LABELS('es', `
expected value (points)¦valor esperado (puntos)
chance of success (%)¦probabilidad de éxito (%)
extra points¦puntos extra
go for it¦ir por ello
field goal¦gol de campo
punt¦despeje
4th & 2¦4.º y 2
4th & 8¦4.º y 8
Go for it¦Ir por ello
Kick the field goal¦Patear el gol de campo
Punt the ball away¦Despejar el balón (punt)
They are all worth the same¦Todas valen exactamente lo mismo
EV is an average; score and clock matter too¦El EV es un promedio; cuentan marcador y reloj
Punts always lead to more points later¦Despejar siempre da más puntos después
The rules force a punt on fourth down¦Las reglas obligan a despejar en cuarto down
The kicker needs more practice in games¦El pateador necesita practicar más en partidos
`);
