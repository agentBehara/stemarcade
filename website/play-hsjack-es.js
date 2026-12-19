/* Physics game hsjack (H117, hydraulic jack): play-screen text in Spanish. */
PLAY('es', `
@hsjack
h¦Palanca: fuerza × distancia al pivote es igual a ambos lados. Pascal: p = F ÷ A es la misma en todo el aceite, así que F₂ = F₁ × A₂ ÷ A₁. Volúmenes iguales: A₁d₁ = A₂d₂. Trabajo de entrada = trabajo de salida. Pasa cm² a m² antes de usar p = F ÷ A.
1¦Palanca del mango¦Empujas el mango del gato hacia abajo con <b>40 N</b>. El mango es una palanca: tu mano está <b>5 veces</b> más lejos del pivote que la varilla de la bomba. ¿Qué fuerza ejerce la varilla sobre el pistón de la bomba?¦Los momentos respecto al pivote se equilibran: F × x = 40 × 5x, así que F = 40 × 5 = 200 N. A cambio, tu mano recorre 5 veces más distancia que la varilla.
2¦Presión bajo el pistón¦El pistón de la bomba tiene un área de <b>2 cm²</b> y se empuja hacia abajo con <b>200 N</b>. Halla la presión del aceite bajo él, <b>p = F ÷ A</b>, en kilopascales (1 cm² = 0.0001 m²).¦A = 2 cm² = 0.0002 m², así que p = F ÷ A = 200 ÷ 0.0002 = 1 000 000 Pa = 1000 kPa, unas 10 veces la presión del aire que nos rodea.
3¦Pascal levanta el émbolo¦Por el principio de Pascal, la misma presión de <b>1000 kPa</b> actúa en todo el aceite, también bajo el émbolo, cuya área es <b>50 cm²</b>. Halla la fuerza hacia arriba sobre el émbolo, <b>F = p × A</b>, en newtons.¦A = 50 cm² = 0.005 m², así que F = p × A = 1 000 000 × 0.005 = 5000 N. Es 25 veces los 200 N sobre el pistón de la bomba, porque el área del émbolo es 25 veces mayor (50 ÷ 2 = 25).
4¦Multiplicación total¦Tu mano empuja con <b>40 N</b>. La palanca multiplica la fuerza por <b>5</b> y los dos pistones la multiplican por <b>25</b>. ¿Cuál es la multiplicación total de fuerza del gato?¦Los multiplicadores en cadena se multiplican: 5 × 25 = 125. Comprobación: 40 N × 125 = 5000 N sobre el émbolo. Sumarlos (5 + 25 = 30) es el error típico.
5¦Un bombeo¦Un bombeo empuja el pistón de la bomba (<b>2 cm²</b>) <b>5 cm</b> hacia abajo. El aceite casi no se comprime, así que el mismo volumen entra bajo el émbolo (<b>50 cm²</b>): <b>A₁d₁ = A₂d₂</b>. ¿Cuánto sube el émbolo, en milímetros?¦Volumen expulsado = A₁d₁ = 2 × 5 = 10 cm³. Subida del émbolo d₂ = 10 ÷ 50 = 0.2 cm = 2 mm. La fuerza creció 25 veces y la distancia se redujo 25 veces.
6¦Trabajo que entra y que sale¦En un bombeo tu mano empuja el extremo del mango con <b>40 N</b> a lo largo de <b>25 cm</b>, y el émbolo levanta <b>5000 N</b> unos <b>2 mm</b>. Sin rozamiento, trabajo de entrada = trabajo de salida. ¿Cuánto trabajo es eso por bombeo?¦Trabajo de entrada = 40 N × 0.25 m = 10 J. Trabajo de salida = 5000 N × 0.002 m = 10 J. El gato multiplica la fuerza, no la energía: paga la gran fuerza con una distancia pequeña.
7¦Bombeos para levantar¦Cada bombeo sube el émbolo <b>2 mm</b>. ¿Cuántos bombeos hacen falta para levantar la carga <b>2 cm</b>?¦2 cm = 20 mm, y 20 ÷ 2 = 10 bombeos. Comprobación con energía: levantar 5000 N una altura de 0.02 m necesita 5000 × 0.02 = 100 J, que son 10 bombeos de 10 J.
8¦Válvula de descarga¦El trabajo ha terminado y abres la <b>válvula de descarga</b>. ¿Qué ocurre?¦Abrir la válvula une el cilindro del émbolo con el depósito. El peso sobre el émbolo empuja el aceite de vuelta al depósito y el émbolo baja, listo para la siguiente elevación. Mientras bombeas, la válvula de descarga cerrada y las válvulas antirretorno impiden que el aceite vuelva.
`);
LABELS('es', `
force on the piston (N)¦fuerza sobre el pistón (N)
pressure (kPa)¦presión (kPa)
force on the ram (N)¦fuerza sobre el émbolo (N)
ram rise (mm)¦subida del émbolo (mm)
strokes¦bombeos
The pump pushes oil into the ram faster¦La bomba mete aceite en el émbolo más rápido
The pressure rises so the jack can lift more¦La presión sube y el gato levanta más
Oil flows back to the reservoir; the ram lowers¦El aceite vuelve al depósito; el émbolo baja
Air gets in and cools the hot oil¦Entra aire y enfría el aceite caliente
pivot¦pivote
pump piston¦pistón de la bomba
ram¦émbolo
reservoir¦depósito
check valves¦válvulas antirretorno
release valve¦válvula de descarga
`);
