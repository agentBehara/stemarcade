/* Physics game hsboil (H126, boiling and evaporation): play-screen text in Spanish. */
PLAY('es', `
@hsboil
h¦Q = mL con m en kg y L en kJ/kg da kJ; 1 kJ = 1000 J y 1 W = 1 J cada segundo. En las rondas de elección, piensa qué debe hacer una molécula para escapar y con qué empuja de vuelta el aire que hay sobre el líquido.
1¦Punto de ebullición alto¦El <b>metano</b> (CH₄) hierve a <b>−161 °C</b>, el <b>amoníaco</b> (NH₃) a <b>−33 °C</b> y el <b>agua</b> (H₂O) a <b>100 °C</b>, aunque sus moléculas tienen casi la misma masa (16, 17 y 18). ¿Por qué el agua hierve a una temperatura tan alta?¦Al hervir se separan moléculas enteras unas de otras; los enlaces dentro de cada molécula siguen intactos. Las moléculas de agua se sujetan entre sí con fuertes puentes de hidrógeno, las de amoníaco con otros más débiles y las de metano solo con fuerzas débiles, así que el orden es 100 °C, luego −33 °C y luego −161 °C. Las masas 16, 17 y 18 son casi iguales, así que la masa no es la razón.
2¦Hervir hasta evaporar¦Una olla de agua ya hierve a <b>100 °C</b>. ¿Cuánta energía debe dar la cocina para evaporar <b>0.5 kg</b> de ella? El calor latente de vaporización del agua es <b>L = 2260 kJ/kg</b>.¦Q = mL = 0.5 × 2260 = 1130 kJ. El agua sigue a 100 °C todo el tiempo: esta energía separa las moléculas en lugar de hacer que se muevan más rápido.
3¦Tiempo del hervidor¦Un hervidor de <b>2 kW</b> evapora <b>0.5 kg</b> de agua a 100 °C, y L = <b>2260 kJ/kg</b>. Si toda su potencia va al agua, ¿cuánto tarda, en segundos?¦Q = mL = 0.5 × 2260 = 1130 kJ = 1 130 000 J. t = Q ÷ P = 1 130 000 ÷ 2000 = 565 s, algo más de 9 minutos. Por eso un hervidor se apaga solo al llegar a hervir.
4¦Olla a presión¦Una olla a presión retiene su vapor hasta que la presión dentro es de unas <b>2 atm</b>, el doble de la presión normal del aire. ¿Por qué la comida se cuece mucho más rápido?¦El agua hierve cuando su presión de vapor iguala la presión que tiene encima. A 2 atm eso requiere más energía, así que el agua hierve cerca de 120 °C en vez de 100 °C, y la comida se cuece mucho más rápido a esa temperatura mayor. Una olla abierta a 1 atm nunca pasa de 100 °C, por fuerte que sea la llama.
5¦Arroz en la montaña¦Unos excursionistas cuecen arroz a <b>3000 m</b>, donde la presión del aire es solo de unas <b>0.7 atm</b>. El agua burbujea con fuerza, pero el arroz tarda mucho más en cocerse. ¿Por qué?¦Con menos presión encima, el agua hierve a menor temperatura: cerca de 90 °C a 0.7 atm. El agua que burbujea no puede calentarse por encima de su punto de ebullición, y el arroz se cuece más despacio a 90 °C que a 100 °C. Por eso los montañeros usan ollas a presión.
6¦Enfriarse con el sudor¦En una carrera larga tu cuerpo pierde <b>0.2 kg</b> de sudor, y todo se evapora de tu piel. A la temperatura de la piel, el sudor necesita unos <b>L = 2400 kJ/kg</b> para evaporarse. ¿Cuánto calor se lleva de tu cuerpo?¦Q = mL = 0.2 × 2400 = 480 kJ, todo tomado de tu piel. L es un poco mayor a la temperatura de la piel que a 100 °C. El sudor que gotea sin evaporarse casi no te enfría.
7¦Vasija de barro fresca¦El agua de una <b>vasija de barro</b> sin esmaltar se mantiene más fresca que el aire en un día caluroso, y un <b>paño mojado</b> sobre la piel se siente frío. En ambos casos el agua se evapora de la superficie. ¿Por qué eso enfría el agua que queda?¦Solo las moléculas con mucha más energía que la media pueden escapar de la superficie. Cuando se van, baja la energía cinética media de las que quedan, así que el agua se enfría. La «energía fría» no existe: el calor fluye del aire caliente a la vasija más fresca.
8¦Día de tender¦Tiendes la misma toalla mojada al aire libre en cuatro días distintos. ¿En qué tipo de día se seca más rápido?¦El calor da a más moléculas energía suficiente para escapar. El aire seco admite más vapor de agua, así que vuelven menos moléculas. El viento se lleva el aire húmedo de junto a la toalla y trae aire seco nuevo. Las tres cosas aceleran la evaporación.
`);
LABELS('es', `
energy (kJ)¦energía (kJ)
time (s)¦tiempo (s)
heat removed (kJ)¦calor retirado (kJ)
Hydrogen bonds hold its molecules together¦Puentes de hidrógeno unen sus moléculas
Its molecules are a lot heavier than the others¦Sus moléculas pesan mucho más que las otras
Its O–H bonds are the hardest to break¦Sus enlaces O–H son los más difíciles de romper
Its molecules are the biggest¦Sus moléculas son las más grandes
Water boils near 80 °C, so it boils sooner¦Hierve cerca de 80 °C, así que hierve antes
Still 100 °C, but the lid keeps the heat in¦Sigue a 100 °C, pero la tapa guarda el calor
Water boils near 120 °C, so it is hotter¦Hierve cerca de 120 °C: está más caliente
The high pressure pushes water into the food¦La alta presión mete el agua en la comida
It boils near 110 °C, and the rice dries out¦Hierve cerca de 110 °C y el arroz se seca
It boils at only about 90 °C, so it is cooler¦Solo hierve a unos 90 °C: está menos caliente
It still boils at 100 °C, but cold air slows it¦Sigue hirviendo a 100 °C, pero el aire frío la frena
Low pressure stops water soaking into rice¦La baja presión impide que el agua entre en el arroz
Water is always colder than the air¦El agua siempre está más fría que el aire
The clay lets the cold from the ground seep in¦El barro deja que el frío del suelo se filtre dentro
Evaporating water gives out cold energy¦El agua que se evapora suelta energía fría
Fastest molecules leave; the rest are slower¦Escapan las más rápidas; quedan las lentas
Cold, dry and still¦Frío, seco y sin viento
Warm, humid and still¦Cálido, húmedo y sin viento
Warm, dry and windy¦Cálido, seco y con viento
Cool, humid and windy¦Fresco, húmedo y con viento
`);
