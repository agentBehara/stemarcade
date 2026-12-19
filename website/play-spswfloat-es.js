/* Real-world game spswfloat (H189, buoyancy and density of a swimmer in fresh and salt water): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@spswfloat
h¦Primero pasa los litros a metros cúbicos (÷ 1000). La fracción bajo el agua es la densidad del cuerpo ÷ la densidad del agua; multiplica por 100 para obtener un porcentaje.
1¦Volumen del cuerpo¦Una nadadora de <b>70 kg</b> tiene una densidad corporal media de <b>985 kg/m³</b>. ¿Cuál es el volumen de su cuerpo, redondeado al litro?¦V = m ÷ ρ = 70 ÷ 985 ≈ 0.071 m³, y 0.071 × 1000 ≈ 71 L.
2¦Flotar en agua dulce¦La densidad de su cuerpo es <b>985 kg/m³</b> y el agua dulce de la piscina es de <b>1000 kg/m³</b>. ¿Qué porcentaje de su cuerpo queda bajo el agua cuando flota?¦fracción bajo el agua = 985 ÷ 1000 = 0.985, así que 98.5 % queda bajo el agua y solo 1.5 % sobresale.
3¦Flotar en el mar¦En el mar el agua es de <b>1025 kg/m³</b>. Con la densidad de su cuerpo aún en <b>985 kg/m³</b>, ¿qué porcentaje de su cuerpo queda bajo el agua, con 1 decimal?¦985 ÷ 1025 ≈ 0.961, así que 96.1 % queda bajo el agua y 3.9 % sobresale, más del doble del 1.5 % en agua dulce.
4¦Más fácil en el mar¦Los nadadores dicen que flotar es <b>más fácil en el mar</b> que en una piscina. ¿Por qué?¦Empuje = densidad del agua × volumen sumergido × g. Cada metro cúbico de agua de mar bajo ella da 1025 × 10 = 10 250 N de empuje en vez de 10 000 N, así que necesita menos cuerpo bajo el agua para sostener el mismo peso.
5¦Una respiración profunda¦Al tomar aire profundamente, la nadadora de <b>70 kg</b> aumenta su volumen a <b>74 L</b>. ¿Cuál es su nueva densidad media, redondeada al kg/m³?¦74 L = 0.074 m³, así que ρ = 70 ÷ 0.074 ≈ 946 kg/m³. El aire de sus pulmones añadió volumen pero casi nada de masa.
6¦Soltarla bajo el agua¦Con esa respiración (<b>74 L</b>) la sujetan totalmente bajo agua dulce (<b>1000 kg/m³</b>) y luego la sueltan. Su peso es <b>700 N</b> y g = 10 N/kg. ¿Cuál es la fuerza neta hacia arriba sobre ella?¦E = 1000 × 0.074 × 10 = 740 N hacia arriba y su peso es 700 N hacia abajo, así que la fuerza neta es 740 − 700 = 40 N hacia arriba y sube.
7¦Piernas que se hunden¦Una nadadora delgada y musculosa flota de espaldas, pero sus <b>piernas se hunden poco a poco</b> mientras el pecho se mantiene arriba. ¿Por qué?¦La grasa tiene unos 900 kg/m³, el músculo unos 1060 kg/m³ y el hueso unos 1900 kg/m³. Su pecho tiene aire y se mantiene ligero, pero sus piernas son sobre todo músculo y hueso, más densos que el agua de 1000 kg/m³, así que se hunden hasta que patalea.
8¦El lago salado¦En un lago muy salado el agua es de <b>1240 kg/m³</b>. Con la densidad de su cuerpo en <b>985 kg/m³</b>, ¿qué porcentaje de su cuerpo queda bajo el agua, con 1 decimal?¦985 ÷ 1240 ≈ 0.794, así que 79.4 % queda bajo el agua y 20.6 % flota sobre la superficie: puede tumbarse sin ningún esfuerzo.
`);
LABELS('es', `
body volume (L)¦volumen del cuerpo (L)
body under water (%)¦cuerpo bajo el agua (%)
body density (kg/m³)¦densidad del cuerpo (kg/m³)
net upward force (N)¦fuerza neta hacia arriba (N)
Salt soaks in and makes her body lighter¦La sal entra y hace su cuerpo más ligero
Denser water: each litre pushes up more¦Agua más densa: cada litro empuja más
Waves keep lifting her up towards the air¦Las olas la levantan una y otra vez hacia arriba
Warmer sea water pushes up more strongly¦El agua de mar más cálida empuja más fuerte
Her legs are longer, so gravity pulls them more¦Sus piernas son más largas, así que la gravedad tira más de ellas
Water is denser near the pool floor¦El agua es más densa cerca del fondo de la piscina
Her legs hold more air than her chest¦Sus piernas tienen más aire que su pecho
Muscle and bone are denser than fat¦El músculo y el hueso son más densos que la grasa
`);
