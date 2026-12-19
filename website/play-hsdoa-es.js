/* Real-world game hsdoa (H109, sound direction finder): play-screen text in Spanish. */
PLAY('es', `
@hsdoa
h¦Pasa los milisegundos a segundos (÷ 1000) antes de usar las fórmulas. Para un rumbo, empieza en el norte y gira en el sentido de las agujas del reloj; dibuja las partes este y norte para ver en qué cuadrante está el sonido.
1¦Diferencia de tiempo¦Dos micrófonos del conjunto están a <b>d = 0.2 m</b> uno del otro. Una palmada llega con <b>θ = 30°</b> respecto al frente, y el sonido viaja a <b>v = 343 m/s</b>. Ajusta la diferencia de tiempos de llegada <b>Δt = d·sinθ ÷ v</b> en ms, con 2 decimales.¦Δt = 0.2 × sin 30° ÷ 343 = 0.2 × 0.5 ÷ 343 = 0.1 ÷ 343 ≈ 0.000292 s ≈ 0.29 ms. El micrófono lejano oye la palmada tras 0.1 m más de recorrido.
2¦¿Qué ángulo?¦Ahora el micrófono lejano oye un silbido <b>0.50 ms</b> después que el cercano. Con <b>d = 0.2 m</b> y <b>v = 343 m/s</b>, gira la fuente hasta el ángulo θ respecto al frente, al grado más cercano.¦sinθ = vΔt ÷ d = 343 × 0.0005 ÷ 0.2 = 0.1715 ÷ 0.2 = 0.8575, así que θ = sin⁻¹(0.8575) ≈ 59°.
3¦El mayor retraso¦Para el mismo par (<b>d = 0.2 m</b>, <b>v = 343 m/s</b>), ¿cuál es la <b>mayor</b> diferencia de tiempo que puede llegar a medir, en ms con 2 decimales?¦Δt = d·sinθ ÷ v es máxima cuando sinθ = 1, es decir θ = 90°, con el sonido llegando a lo largo de la línea de los micrófonos. Δt = 0.2 ÷ 343 ≈ 0.000583 s ≈ 0.58 ms.
4¦Cuenta las muestras¦El conjunto graba cada micrófono a <b>48 kHz</b> (48 000 muestras cada segundo). El micrófono este oye una palmada <b>0.25 ms</b> después que el oeste. ¿Cuántas muestras dura ese retraso?¦Una muestra dura 1 ÷ 48 000 s ≈ 0.0208 ms. Muestras = Δt × frecuencia = 0.00025 × 48 000 = 12 muestras.
5¦¿Por qué cuatro micrófonos?¦Un solo par de micrófonos ya mide Δt. ¿Por qué el localizador usa una <b>cruz de cuatro</b> micrófonos en vez de solo dos?¦Un par solo mide Δt = d·sinθ ÷ v, y un sonido a θ por delante y su imagen reflejada por detrás del par dan exactamente el mismo Δt. Un segundo par en ángulo recto deshace el empate, así que la cruz halla la dirección en toda la vuelta, 360°.
6¦Rumbo de brújula¦El micrófono <b>este</b> oye un sonido <b>0.40 ms</b> antes que el oeste, y el micrófono <b>sur</b> lo oye <b>0.30 ms</b> antes que el norte. Cada Δt es proporcional a esa parte de la dirección del sonido. Ajusta el rumbo de brújula, en el sentido de las agujas del reloj desde el norte, al grado más cercano.¦El sonido viene de 0.40 al este y 0.30 al sur. Medido desde el este hacia el sur el ángulo es tan⁻¹(0.30 ÷ 0.40) ≈ 36.9°, así que el rumbo es 90° + 36.9° ≈ 127°. Un simple tan⁻¹(0.40 ÷ −0.30) da −53°, por eso hace falta atan2 (o un dibujo) para elegir el cuadrante correcto.
7¦Lee el rumbo¦El localizador indica un rumbo de <b>72°</b>. Los rumbos se miden <b>en el sentido de las agujas del reloj desde el norte</b>. ¿Qué rayo de la brújula apunta hacia el sonido?¦Empieza en el norte (0°) y gira 72° en el sentido del reloj, hacia el este (90°). El rayo 2 está a 72° al este del norte, solo 18° antes del este. El rayo 1 (18°) mide 72° desde el este, el rayo 3 (108°) mide desde el sur, y el rayo 4 (288°) gira hacia el lado equivocado.
8¦Tarde calurosa¦En una tarde de <b>35 °C</b> el aire está más caliente que los <b>20 °C</b> para los que se ajustó el localizador. Usando <b>v ≈ 331 + 0.6T</b>, ajusta la velocidad del sonido.¦v ≈ 331 + 0.6 × 35 = 331 + 21 = 352 m/s. A 20 °C la misma regla da 331 + 12 = 343 m/s, así que un localizador que siguiera usando 343 m/s calcularía sus ángulos un poco mal.
`);
LABELS('es', `
straight ahead¦al frente
time¦tiempo
one sample¦una muestra
2 mics¦2 micrófonos
4 mics¦4 micrófonos
time difference (ms)¦diferencia de tiempo (ms)
angle θ (°)¦ángulo θ (°)
samples¦muestras
bearing (°)¦rumbo (°)
speed of sound (m/s)¦velocidad del sonido (m/s)
Four mics make the sound louder¦Cuatro micrófonos suben el volumen
Sound travels faster across four mics¦El sonido va más rápido entre cuatro micrófonos
A pair cannot tell front from back¦Un par no distingue delante de detrás
A pair cannot hear high notes¦Un par no oye las notas agudas
Ray 1¦Rayo 1
Ray 2¦Rayo 2
Ray 3¦Rayo 3
Ray 4¦Rayo 4
`);
