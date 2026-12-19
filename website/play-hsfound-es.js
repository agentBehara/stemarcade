/* Real-world game hsfound (H119, foundations): play-screen text in Spanish. */
PLAY('es', `
@hsfound
h¦1 kPa = 1 kN/m², así que kN ÷ m² da kPa y kPa × m² da kN. Una zapata cuadrada de área A tiene lados √A. Redondea siempre hacia arriba el número de pilotes.
1¦Presión sobre el suelo¦Una columna baja una carga de <b>600 kN</b> sobre una zapata cuadrada de <b>2 m × 2 m</b>. Ajusta la presión que la zapata ejerce sobre el suelo, en kPa (1 kPa = 1 kN/m²).¦Área = 2 × 2 = 4 m², así que q = P ÷ A = 600 ÷ 4 = 150 kN/m² = 150 kPa. Usar el lado de 2 m en lugar del área de 4 m² daría 300 kPa, el doble de lo correcto.
2¦Dimensiona la zapata¦Una columna soporta <b>800 kN</b>. La presión admisible del suelo es <b>200 kPa</b>. Ajusta el área de zapata más pequeña que mantiene la presión dentro del valor seguro, en m².¦A = P ÷ q = 800 ÷ 200 = 4 m². Una zapata cuadrada de 4 m² tiene lados de √4 = 2 m, así que mide 2 m × 2 m.
3¦La capa de PCC¦Antes de hormigonar la zapata se coloca en el fondo del pozo una capa delgada de <b>hormigón en masa</b> (PCC), sin acero. ¿Para qué sirve?¦La capa de PCC da una superficie limpia y plana para replantear y hormigonar, evita que el hormigón fresco pierda agua y finos hacia el suelo y mantiene las barras de acero lejos del terreno húmedo para que conserven su recubrimiento. No hace más fuerte el suelo ni sustituye al acero.
4¦Volumen de la capa de PCC¦La capa de PCC bajo una zapata mide <b>2.5 m × 2.5 m</b> y tiene <b>0.1 m</b> de espesor. ¿Cuánto hormigón hace falta, en m³?¦V = L × B × t = 2.5 × 2.5 × 0.1 = 6.25 × 0.1 = 0.625 m³. Un espesor de 100 mm es 0.1 m; usar 100 por error da 625 m³.
5¦Resistencia por punta¦La punta de un pilote se apoya en un estrato firme que soporta <b>3000 kPa</b>. El área de la punta es <b>0.2 m²</b>. Ajusta la carga que puede soportar la punta, en kN.¦Q = q × A = 3000 × 0.2 = 600 kN, porque kPa × m² = kN/m² × m² = kN.
6¦Fricción lateral¦Otro pilote recibe <b>600 kN</b> por punta. Su fuste tiene un perímetro de <b>1.5 m</b>, y <b>12 m</b> de él están en arcilla que lo sujeta con una fricción lateral de <b>30 kPa</b>. Ajusta la capacidad última total del pilote, en kN.¦Área del fuste = 1.5 × 12 = 18 m², así que fricción lateral = 30 × 18 = 540 kN. Total = 540 + 600 = 1140 kN.
7¦Hasta el terreno firme¦Los primeros 10 m de un solar son <b>arcilla blanda</b> con un <b>estrato firme</b> debajo. ¿Por qué los pilotes deben llegar hasta el estrato firme?¦La arcilla blanda no puede soportar la carga del edificio en la punta ni sujetar el fuste con fuerza suficiente, así que pilotes cortos seguirían hundiéndose de forma desigual y el edificio se agrietaría o se inclinaría. La carga debe llegar a un suelo o roca que pueda soportarla.
8¦¿Cuántos pilotes?¦Una columna soporta <b>2000 kN</b>. Los ensayos de carga muestran que cada pilote falla con una carga última de <b>1250 kN</b>, y el proyectista usa un factor de seguridad de <b>2.5</b>. ¿Cuántos pilotes van bajo el encepado de la columna?¦Carga segura por pilote = 1250 ÷ 2.5 = 500 kN. Número de pilotes = 2000 ÷ 500 = 4. Si la división no es exacta, redondea hacia arriba.
`);
LABELS('es', `
column¦columna
footing¦zapata
soil¦suelo
plan view¦vista en planta
safe bearing¦presión admisible
steel bars¦barras de acero
PCC bed¦capa de PCC
pile¦pilote
soft clay¦arcilla blanda
firm layer¦estrato firme
skin friction¦fricción lateral
end bearing¦punta
total¦total
pile cap¦encepado
pressure (kPa)¦presión (kPa)
area (m²)¦área (m²)
volume (m³)¦volumen (m³)
end bearing (kN)¦resistencia por punta (kN)
total capacity (kN)¦capacidad total (kN)
piles¦pilotes
It doubles the strength of the soil below¦Duplica la resistencia del suelo de abajo
Clean, level base; keeps steel off wet soil¦Base limpia y plana; acero lejos del suelo húmedo
It takes the place of steel in the footing¦Ocupa el lugar del acero dentro de la zapata
It waterproofs the footing for its whole life¦Impermeabiliza la zapata para toda su vida
The firm layer keeps the piles from rusting¦El estrato firme evita que los pilotes se oxiden
In soft clay alone they would settle or tilt¦Solo en arcilla blanda se hundirían o inclinarían
Longer piles are heavier, so they hold more¦Los pilotes largos pesan más, así que sujetan más
Firm soil lets the pile cap be made thinner¦El suelo firme permite un encepado más delgado
`);
