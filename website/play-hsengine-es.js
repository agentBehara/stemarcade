/* Real-world game hsengine (H101, inside a car engine): play-screen text in Spanish. */
PLAY('es', `
@hsengine
h¦Pasa las rpm a vueltas por segundo dividiendo entre 60. Un ciclo de cuatro tiempos dura 2 vueltas del cigüeñal. 1 cc = 1 cm³ y 1000 cc = 1 L.
1¦Los cuatro tiempos¦Cada cilindro de un motor de gasolina de cuatro tiempos repite cuatro tiempos, empezando por la <b>admisión</b>. ¿En qué <b>orden</b> van?¦Admisión: el pistón baja y entran aire y combustible. Compresión: las dos válvulas están cerradas y el pistón comprime la mezcla. Explosión: la chispa la enciende y el gas caliente empuja el pistón hacia abajo. Escape: el pistón expulsa los gases quemados. 4 tiempos × 180° = 720°, así que un ciclo dura 2 vueltas del cigüeñal.
2¦Cilindrada¦Cada cilindro tiene un <b>diámetro</b> d = <b>8 cm</b> y una <b>carrera</b> L = <b>10 cm</b>, y hay n = <b>4</b> cilindros. Halla la cilindrada V = (π/4)d² × L × n en cc, redondeada al 10 más cercano (π ≈ 3.14).¦Un cilindro: (π/4) × 8² × 10 = 0.785 × 64 × 10 ≈ 502 cc. Cuatro cilindros: 4 × 502 ≈ 2010 cc, unos 2.0 L.
3¦Relación de compresión¦Al ir de abajo arriba, el pistón barre <b>450 cc</b> (V_s), y arriba queda un espacio de <b>50 cc</b> sobre él (V_c). Halla la relación de compresión (V_s + V_c) ÷ V_c.¦(450 + 50) ÷ 50 = 500 ÷ 50 = 10, así que la mezcla se comprime a la décima parte de su volumen: una relación de compresión de 10 : 1. Una relación mayor saca más trabajo del mismo combustible, hasta que la mezcla empieza a detonar.
4¦Velocidad del árbol de levas¦El cigüeñal gira a <b>3000 rpm</b>. Cada válvula debe abrirse <b>una vez</b> en cada ciclo de cuatro tiempos. ¿A cuántas rpm gira el árbol de levas?¦Un ciclo (4 tiempos) dura 2 vueltas del cigüeñal, y cada leva abre su válvula una vez por ciclo, así que el árbol de levas da una vuelta por cada 2 vueltas del cigüeñal: 3000 ÷ 2 = 1500 rpm. Por eso el piñón de levas tiene el doble de dientes que el del cigüeñal.
5¦Tiempos de explosión¦Un motor de cuatro tiempos de <b>4 cilindros</b> gira a <b>3000 rpm</b>. ¿Cuántos <b>tiempos de explosión</b> hay cada segundo, contando todos los cilindros?¦3000 ÷ 60 = 50 vueltas por segundo. Cada cilindro explota una vez cada 2 vueltas, así que hace 50 ÷ 2 = 25 explosiones por segundo, y 4 × 25 = 100 por segundo. Los cilindros se turnan: una explosión cada media vuelta.
6¦De subir y bajar a girar¦Los pistones solo se mueven <b>arriba y abajo</b>, pero las ruedas necesitan <b>rotación</b>. ¿Qué pieza convierte el movimiento rectilíneo de los pistones en rotación?¦Cada biela empuja una muñequilla descentrada, como la pierna de un ciclista sobre el pedal, y eso hace girar el cigüeñal. El árbol de levas y la cadena de distribución los mueve el cigüeñal, y el volante solo suaviza el giro entre explosiones.
7¦Segmentos del pistón¦Cada pistón lleva <b>segmentos</b> (aros) en ranuras alrededor de su costado, que aprietan hacia fuera contra la pared del cilindro. ¿Para qué sirven?¦Los segmentos de compresión de arriba aprietan la pared del cilindro para que el gas caliente no se escape junto al pistón, y el segmento rascador de abajo quita el aceite sobrante de la pared para que no se queme. Unos segmentos gastados dejan escapar gas y hacen que el motor queme aceite.
8¦Potencia del motor¦A <b>3000 rpm</b> el motor da un par de <b>150 N·m</b>. Halla su potencia P = τω en kW, donde ω = 2π × (rpm ÷ 60). Usa π ≈ 3.14.¦ω = 2 × 3.14 × (3000 ÷ 60) = 6.28 × 50 = 314 rad/s. P = τω = 150 × 314 = 47 100 W ≈ 47.1 kW.
`);
LABELS('es', `
displacement (cc)¦cilindrada (cc)
compression ratio (: 1)¦relación de compresión (: 1)
camshaft speed (rpm)¦velocidad del árbol de levas (rpm)
power strokes per second¦explosiones por segundo
power (kW)¦potencia (kW)
Intake, power, compression, exhaust¦Admisión, explosión, compresión, escape
Compression, intake, power, exhaust¦Compresión, admisión, explosión, escape
Intake, compression, power, exhaust¦Admisión, compresión, explosión, escape
Intake, compression, exhaust, power¦Admisión, compresión, escape, explosión
Camshaft¦Árbol de levas
Crankshaft¦Cigüeñal
Timing chain¦Cadena de distribución
Flywheel¦Volante de inercia
Cushion the piston at the top¦Amortiguar el pistón arriba
Carry the spark to the fuel¦Llevar la chispa al combustible
Cool the fuel before it burns¦Enfriar el combustible antes de arder
Seal the gas and scrape oil off the wall¦Sellar el gas y rascar el aceite de la pared
camshaft¦árbol de levas
rocker arm¦balancín
valve spring¦muelle de válvula
spark plug¦bujía
cylinder head¦culata
timing chain¦cadena de distribución
cylinder block¦bloque motor
piston¦pistón
crankshaft¦cigüeñal
connecting rod¦biela
oil pump¦bomba de aceite
oil pan¦cárter
cylinder wall¦pared del cilindro
piston rings¦segmentos
flywheel¦volante
ring gear¦corona dentada
`);
