/* Real-world game hsturbo (H72, jet engines / turbofan): play-screen text in Spanish. */
PLAY('es', `
@hsturbo
h¦El empuje usa la velocidad que gana el aire, no su velocidad de salida. Para la relación de derivación, halla primero el caudal del núcleo. Las etapas iguales se multiplican: eleva la relación de una etapa al número de etapas. La potencia del combustible es kilogramos por segundo por julios por kilogramo.
1¦Empuje de una corriente¦En crucero pasan por el motor <b>400 kg</b> de aire cada segundo. Entra a <b>200 m/s</b> y sale a <b>300 m/s</b>. Ajusta el empuje <b>F = ṁ(v_out − v_in)</b>, en kN.¦F = 400 kg/s × (300 − 200) m/s = 400 × 100 = 40 000 N = 40 kN. Solo cuenta la velocidad que añade el motor: usar solo 300 m/s daría 120 kN, el triple de lo correcto.
2¦Relación de derivación¦El fan traga <b>500 kg</b> de aire cada segundo. <b>450 kg/s</b> rodean el núcleo por el conducto de derivación y el resto pasa por el núcleo. Ajusta la relación de derivación = caudal derivado ÷ caudal del núcleo.¦Caudal del núcleo = 500 − 450 = 50 kg/s, así que la relación de derivación = 450 ÷ 50 = 9: nueve kilogramos rodean el núcleo por cada kilogramo que pasa por él.
3¦Compresión etapa a etapa¦El compresor tiene <b>8 etapas</b> y cada etapa multiplica la presión <b>× 1.5</b>. Ajusta la relación de presiones total p_out ÷ p_in.¦Las relaciones iguales se multiplican: 1.5⁸ = 1.5² × 1.5² × 1.5² × 1.5² = 2.25⁴ ≈ 25.6. Sumar daría solo 8 × 1.5 = 12, muy poco.
4¦¿Qué mueve el fan?¦El fan y el compresor necesitan mucha potencia para seguir girando. En vuelo, ¿qué los mueve?¦El gas caliente y a alta presión de la cámara de combustión empuja los álabes de la turbina y la hace girar; los ejes llevan esa potencia hacia delante al compresor y al fan. La tobera solo acelera el gas y la bomba solo mueve combustible.
5¦Fan grande, menos combustible¦Los aviones de línea modernos usan un fan enorme con alta relación de derivación en vez de un motor delgado con un chorro muy rápido. ¿Por qué?¦El empuje es ṁΔv, pero la energía que recibe el chorro es ½ṁΔv². Doblar ṁ y reducir Δv a la mitad mantiene el empuje y reduce a la mitad la energía desperdiciada en el chorro; además, el chorro más lento es mucho más silencioso.
6¦Potencia del combustible¦El motor quema <b>1 kg</b> de combustible cada segundo y cada kilogramo libera <b>43 MJ</b> de calor. Ajusta la potencia térmica liberada en la cámara de combustión, en MW.¦P = 1 kg/s × 43 MJ/kg = 43 MJ/s = 43 MW. Solo alrededor de un tercio acaba empujando el avión; el resto sale como calor en el escape.
`);
LABELS('es', `
thrust¦empuje
bypass¦derivación
core¦núcleo
fan¦fan
combustor¦cámara de combustión
nozzle¦tobera
compressor¦compresor
turbine¦turbina
fuel¦combustible
slim engine, fast jet¦motor delgado, chorro rápido
big fan, slower jet¦fan grande, chorro más lento
intake¦admisión
compression¦compresión
combustion¦combustión
thrust (kN)¦empuje (kN)
bypass ratio¦relación de derivación
pressure ratio¦relación de presiones
power (MW)¦potencia (MW)
An electric motor in the hub¦Un motor eléctrico en el buje
The turbine, using the hot gas¦La turbina, con el gas caliente
The exhaust nozzle¦La tobera de escape
The fuel pump¦La bomba de combustible
It makes the engine lighter¦Hace el motor más ligero
It heats the air more¦Calienta más el aire
Lots of air a bit faster uses less fuel¦Mucho aire algo más rápido: menos combustible
It stops ice forming on the wings¦Evita el hielo en las alas
`);
