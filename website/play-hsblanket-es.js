/* Real-world game hsblanket (H108, tank nitrogen blanketing): play-screen text in Spanish. */
PLAY('es', `
@hsblanket
h¦Usa la presión absoluta y los kelvin (K = °C + 273) en las leyes de los gases. Una señal de 4–20 mA tiene 16 mA de intervalo: halla qué fracción del rango es la presión y suma esa parte de 16 mA a 4 mA.
1¦¿Manométrica o absoluta?¦El regulador del colchón mantiene el espacio de vapor a <b>1.5 kPa manométricos</b>, es decir, 1.5 kPa por encima del aire exterior. La presión del aire es <b>101.3 kPa</b>. ¿Cuál es la <b>presión absoluta</b> del N₂ en el tanque?¦Presión absoluta = presión manométrica + presión atmosférica = 1.5 + 101.3 = 102.8 kPa. Un manómetro marca cero a la presión atmosférica, así que solo muestra los 1.5 kPa de más.
2¦Llenar el hueco¦Una bomba de trasvase saca crudo del tanque a <b>5 m³ por minuto</b>. Para mantener la presión estable, el N₂ debe llenar cada metro cúbico que deja el crudo. ¿Qué caudal de N₂ debe dejar entrar la válvula de colchón, en <b>m³/h</b> a la presión del colchón?¦El N₂ sustituye al crudo volumen por volumen: 5 m³/min × 60 min/h = 300 m³/h. Con menos N₂ la presión caería hacia el vacío y podría entrar aire.
3¦¿Cuánto nitrógeno?¦En una hora de bombeo entran <b>300 m³</b> de N₂ a <b>102.8 kPa</b> absolutos y <b>27 °C</b>. Con <b>pV = nRT</b>, R = 8.31 J/(mol·K) y N₂ = 28 g/mol, halla la masa de N₂ usada, redondeada a 10 kg.¦T = 27 + 273 = 300 K. n = pV ÷ RT = 102 800 × 300 ÷ (8.31 × 300) ≈ 12 371 mol, y m = 12 371 × 0.028 ≈ 346 kg, unos 350 kg. Con la presión manométrica de 1.5 kPa saldrían solo unos 5 kg.
4¦Fuera el oxígeno¦El vapor de crudo llena el espacio sobre el líquido, y una sola chispa podría encender una mezcla de vapor dentro de su <b>rango de inflamabilidad</b>. ¿Por qué el colchón de N₂ hace seguro este espacio?¦Un fuego necesita combustible, oxígeno y una chispa. El vapor de hidrocarburo solo arde entre un 1 % y un 8 % en aire, y solo si hay más de un 11 % de oxígeno. El N₂ mantiene el oxígeno muy por debajo de eso, así que ninguna mezcla sobre el crudo puede arder, haya el vapor que haya.
5¦Válvula de alivio¦La <b>PVRV</b> (válvula de alivio de presión y vacío) del techo es la última defensa si falla el sistema de colchón. ¿Cuándo se abre?¦Un platillo se levanta para expulsar gas cuando la presión supera su ajuste de presión (un regulador atascado, un día caluroso, un llenado rápido); otro deja entrar aire cuando se forma vacío (un vaciado rápido sin suministro de N₂). Así el techo delgado no revienta ni se hunde.
6¦El tanque respira¦Una tarde soleada, los <b>2000 m³</b> de gas sobre el crudo se calientan de <b>27 °C</b> a <b>42 °C</b>, con la presión constante. Con <b>V₂ = V₁T₂ ÷ T₁</b>, ¿cuánto gas debe salir por el venteo, en m³?¦Usa kelvin: T₁ = 300 K y T₂ = 315 K. V₂ = 2000 × 315 ÷ 300 = 2100 m³, así que deben salir 2100 − 2000 = 100 m³. Por la noche el gas se enfría y la válvula de colchón vuelve a dejar entrar N₂.
7¦Ajustes en orden¦El techo aguanta como máximo <b>+5 kPa</b> y <b>−1 kPa</b> manométricos. La válvula de colchón añade N₂ por debajo de su ajuste; la PVRV ventea por encima de su ajuste de presión y deja entrar aire por debajo de su ajuste de vacío. ¿Qué ajustes son seguros?¦El orden debe ser: límite del techo −1 < entrada de aire −0.5 < colchón 1.5 < venteo 3.5 < límite del techo +5 kPa. Si el N₂ entra a 4, sale directo por el venteo; ventear a 6 revienta antes el techo; dejar entrar aire solo a −2 deja que el techo se hunda antes.
8¦Señal de 4–20 mA¦El transmisor de presión tiene un rango de <b>−1 a +7 kPa</b> manométricos y envía <b>4 mA</b> en el extremo inferior del rango y <b>20 mA</b> en el superior. El tanque está a su presión de colchón de <b>1.5 kPa</b>. ¿Qué corriente envía el transmisor?¦El intervalo es 7 − (−1) = 8 kPa, y 1.5 kPa está 1.5 − (−1) = 2.5 kPa por encima del inicio: 2.5 ÷ 8 = 0.3125 del rango. I = 4 + 16 × 0.3125 = 4 + 5 = 9 mA. Un cable cortado marca 0 mA; por eso la señal empieza en 4 mA.
`);
LABELS('es', `
absolute pressure (kPa)¦presión absoluta (kPa)
N₂ flow (m³/h)¦caudal de N₂ (m³/h)
N₂ mass (kg)¦masa de N₂ (kg)
gas vented (m³)¦gas venteado (m³)
current (mA)¦corriente (mA)
N₂ cools the oil so no vapour forms¦El N₂ enfría el crudo y no se forma vapor
N₂ reacts with the vapour and destroys it¦El N₂ reacciona con el vapor y lo destruye
Too little O₂ is left for the vapour to burn¦Queda muy poco O₂ para que el vapor arda
The extra pressure stops sparks forming¦La presión extra impide que salten chispas
Only when the pressure is too high¦Solo cuando la presión es demasiado alta
Only when there is too much vacuum¦Solo cuando hay demasiado vacío
Whenever N₂ flows into the tank¦Siempre que entra N₂ en el tanque
On too much pressure or too much vacuum¦Con demasiada presión o demasiado vacío
N₂ in 4, vent 3.5, air in −0.5 kPa¦N₂ entra a 4, venteo 3.5, aire entra a −0.5 kPa
N₂ in 1.5, vent 3.5, air in −0.5 kPa¦N₂ entra a 1.5, venteo 3.5, aire entra a −0.5 kPa
N₂ in 1.5, vent 6, air in −0.5 kPa¦N₂ entra a 1.5, venteo 6, aire entra a −0.5 kPa
N₂ in 1.5, vent 3.5, air in −2 kPa¦N₂ entra a 1.5, venteo 3.5, aire entra a −2 kPa
flowmeter¦caudalímetro
flow-control valve¦válvula de caudal
pressure regulator¦regulador de presión
N₂ supply¦suministro de N₂
blanket valve¦válvula de colchón
pressure transmitter¦transmisor de presión
transfer pump¦bomba de trasvase
crude oil¦crudo
vapour space¦espacio de vapor
`);
