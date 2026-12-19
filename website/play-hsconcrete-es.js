/* Real-world game hsconcrete (H118, compacting fresh concrete): play-screen text in Spanish. */
PLAY('es', `
@hsconcrete
h¦Pasa el porcentaje a decimal antes de multiplicar (5 % = 0.05). Para puntos a lo largo de una línea, cuenta primero los huecos y luego suma 1. Divide una cantidad por minuto entre 60 para tenerla por segundo (Hz).
1¦Aire en la mezcla¦El hormigón bien compactado tiene una densidad de <b>2400 kg/m³</b>. Un cubo mal compactado de <b>1 m³</b> aún retiene <b>5 %</b> de aire atrapado. Ajusta su densidad.¦Con 5 % de aire, solo el 95 % del cubo es hormigón: ρ = 2400 × 0.95 = 2400 − 120 = 2280 kg/m³. Los 120 kg que faltan en cada metro cúbico son solo aire.
2¦Resistencia perdida¦Un muro se diseñó para <b>30 MPa</b>, pero su hormigón tiene <b>4 %</b> de huecos de aire. Usa la regla práctica: se pierde cerca del <b>5 %</b> de la resistencia por cada <b>1 %</b> de huecos. Ajusta la resistencia que queda.¦Regla práctica: 4 % de huecos × 5 % por cada 1 % = 20 % de la resistencia perdida. 30 × (1 − 0.20) = 30 × 0.8 = 24 MPa, así que se ha perdido una quinta parte de la resistencia de diseño.
3¦¿Por qué vibrarlo?¦Los obreros meten un <b>vibrador de aguja</b> en marcha en el hormigón fresco. ¿Por qué así el hormigón queda más denso?¦La vibración hace que la mezcla rígida se comporte como un líquido por un momento. El aire es mucho más ligero que la mezcla, así que las burbujas suben y escapan por arriba mientras la pasta llena los huecos. No se añade agua, calor ni química.
4¦Solapa los círculos¦Cada inserción de la aguja compacta el hormigón dentro de un <b>radio de acción</b> de <b>40 cm</b>. Regla práctica: insértala a no más de <b>1.5 ×</b> ese radio de distancia. Ajusta la separación máxima.¦Separación ≤ 1.5 × R = 1.5 × 40 = 60 cm. Así cada círculo de 40 cm llega más allá del punto medio entre dos inserciones, los círculos se solapan y no queda ninguna zona sin vibrar; a 80 cm apenas se tocarían.
5¦Cuenta las inserciones¦Un muro mide <b>6 m</b> de largo. La aguja entra cada <b>0.5 m</b>, empezando en un extremo y terminando en el otro. ¿Cuántos puntos de inserción hay?¦6 ÷ 0.5 = 12 huecos entre puntos, y una fila de 12 huecos tiene 12 + 1 = 13 puntos, porque los dos extremos del muro llevan uno.
6¦¿Qué tan rápido vibra?¦Un vibrador de aguja da <b>12 000</b> vibraciones por minuto. Ajusta su frecuencia.¦12 000 vibraciones por minuto ÷ 60 = 200 por segundo = 200 Hz. Cada vibración dura T = 1 ÷ 200 = 0.005 s = 5 ms.
7¦Capa a capa¦Un muro alto se llena en varias <b>capas</b>. ¿Qué espesor debe tener cada capa y hasta dónde debe llegar la aguja?¦Capas de unos 30–50 cm permiten que la aguja llegue al fondo de cada una. Meterla 10–15 cm en la capa de abajo, mientras aún está fresca, mezcla la junta y las dos capas se unen en un solo muro macizo.
8¦Demasiada vibración¦Un obrero deja la aguja funcionando en un mismo punto <b>demasiado tiempo</b>. ¿Qué le pasa al hormigón allí?¦Vibrar demasiado deja que las piedras pesadas se hundan mientras el agua y la pasta fina suben (exudación). La mezcla se separa (segregación): débil y aguada arriba, pedregosa abajo. Para cuando las burbujas dejen de subir y la superficie se vea brillante.
`);
LABELS('es', `
density (kg/m³)¦densidad (kg/m³)
strength (MPa)¦resistencia (MPa)
spacing (cm)¦separación (cm)
insertion points¦puntos de inserción
frequency (Hz)¦frecuencia (Hz)
It adds water so the mix runs freely¦Añade agua y la mezcla corre suelta
It warms the mix so it sets faster¦Calienta la mezcla y fragua antes
Mix flows briefly; air bubbles rise out¦Fluye un momento; las burbujas suben
It starts a chemical change in cement¦Inicia un cambio químico en el cemento
One full-height pour; vibrate the top only¦Todo de una vez; vibrar solo arriba
Layers 30–50 cm; needle 10–15 cm into the one below¦Capas de 30–50 cm; aguja 10–15 cm en la de abajo
Layers 30–50 cm; needle stops above the one below¦Capas de 30–50 cm; aguja sin entrar en la de abajo
Layers about 2 m deep; needle in the top 10 cm¦Capas de unos 2 m; aguja en los 10 cm de arriba
Denser and stronger: more is always better¦Más denso y fuerte: más siempre es mejor
Extra air is whipped in, like beating cream¦Mete más aire, como al batir nata
The cement heats up and sets in seconds¦El cemento se calienta y fragua en segundos
Stones sink, watery paste rises: segregation¦Las piedras se hunden y sube pasta aguada: segregación
dense¦denso
honeycombed¦con coqueras
air voids¦huecos de aire
design strength¦resistencia de diseño
rule of thumb¦regla práctica
formwork¦encofrado
steel cage¦armadura
vibrator¦vibrador
top view¦vista superior
side view¦vista lateral
new layer¦capa nueva
older layer¦capa anterior
`);
