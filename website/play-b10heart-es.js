/* High-school biology game b10heart (H220, heart and circulation): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@b10heart
h¦Trabaja primero en mililitros y luego divide entre 1000 para tener litros. Para hallar una frecuencia cardiaca, pasa los litros a mililitros antes de dividir entre el volumen sistólico.
1¦Camino por el corazón¦La sangre que vuelve del <b>cuerpo</b> entra en el corazón. ¿En qué orden pasa antes de salir de nuevo hacia el cuerpo?¦La sangre del cuerpo tiene poco oxígeno: entra en la aurícula derecha, baja al ventrículo derecho y se bombea a los pulmones. La sangre rica en oxígeno vuelve a la aurícula izquierda, pasa al ventrículo izquierdo y se bombea a todo el cuerpo. Eso es la circulación doble.
2¦Gasto cardiaco¦En reposo un corazón late <b>70</b> veces por minuto y bombea <b>70 mL</b> en cada latido. ¿Cuál es el gasto cardiaco en litros por minuto?¦Gasto cardiaco = 70 × 70 mL = 4900 mL por minuto = 4.9 L/min. Es más o menos toda la sangre del cuerpo dando una vuelta cada minuto.
3¦Corazón de corredora¦En una carrera, el corazón de una corredora bombea <b>18 L</b> por minuto, y cada latido ahora expulsa <b>120 mL</b>. ¿Cuál es la frecuencia cardiaca?¦18 L = 18,000 mL, y frecuencia = 18,000 ÷ 120 = 150 latidos por minuto. El entrenamiento fortalece el corazón, que bombea más en cada latido y necesita menos latidos.
4¦Pared gruesa¦El <b>ventrículo izquierdo</b> tiene una pared unas tres veces más gruesa que la del derecho. ¿Por qué?¦El ventrículo izquierdo debe empujar la sangre por todo el cuerpo, así que necesita mucha presión y una pared gruesa y fuerte. El derecho solo bombea a los pulmones, que están cerca y son delicados, y le basta con menos presión.
5¦Paredes más finas¦¿Qué vasos sanguíneos tienen paredes de <b>una sola célula</b> de grosor, para que el oxígeno y el alimento pasen a las células?¦Los capilares son tan estrechos que los glóbulos rojos pasan en fila, y sus paredes miden una célula de grosor. El oxígeno y el alimento salen a las células, y el dióxido de carbono y los desechos entran. En el dibujo, el vaso 1 es una arteria, el 2 una vena y el 3 un capilar.
6¦Leer 120/80¦Una medida de presión arterial es <b>120/80 mmHg</b>. ¿Qué indica el <b>120</b>?¦120 es la presión sistólica, el máximo en las arterias cuando los ventrículos se contraen. 80 es la diastólica, mientras el corazón se relaja y se vuelve a llenar. Ambas se miden en milímetros de mercurio.
7¦Plasma¦Un adulto tiene unos <b>5 L</b> de sangre. Cerca del <b>55 %</b> es plasma, la parte líquida y pálida. ¿Cuántos litros de plasma son?¦Plasma = 5 L × 55 ÷ 100 = 2.75 L. El plasma es casi todo agua y lleva alimento, sales, hormonas y dióxido de carbono; el otro 45 % son sobre todo glóbulos rojos.
8¦Un día bombeando¦El corazón late unas <b>100,000</b> veces al día y bombea unos <b>70 mL</b> por latido. ¿Cuántos litros bombea más o menos en un día?¦100,000 × 70 mL = 7,000,000 mL = 7000 L en un día, como para llenar un pequeño camión cisterna, todo con una bomba del tamaño de tu puño.
`);
LABELS('es', `
cardiac output (L/min)¦gasto cardiaco (L/min)
heart rate (beats/min)¦frecuencia cardiaca (latidos/min)
plasma (L)¦plasma sanguíneo (L)
litres pumped per day¦litros bombeados al día
from the body¦desde el cuerpo
to the body¦hacia el cuerpo
beats/min¦latidos/min
per beat¦por latido
right ventricle¦ventrículo derecho
left ventricle¦ventrículo izquierdo
to the lungs¦a los pulmones
to the whole body¦a todo el cuerpo
of blood¦de sangre
plasma¦plasma
red cells¦glóbulos rojos
white cells and platelets¦glóbulos blancos y plaquetas
beats a day¦latidos al día
RA → RV → lungs → LA → LV¦RA → RV → pulmones → LA → LV
LA → LV → lungs → RA → RV¦LA → LV → pulmones → RA → RV
RA → LA → lungs → RV → LV¦RA → LA → pulmones → RV → LV
RV → RA → lungs → LV → LA¦RV → RA → pulmones → LV → LA
It holds more blood than the right side¦Contiene más sangre que el lado derecho
It pumps blood only to the nearby lungs¦Solo bombea a los pulmones, que están cerca
It pumps blood all round the body¦Bombea sangre a todo el cuerpo
It stores oxygen for the heart muscle¦Guarda oxígeno para el músculo del corazón
Arteries, under high pressure¦Arterias, a alta presión
Veins, with valves inside¦Venas, con válvulas dentro
Capillaries, between the two¦Capilares, entre las dos
The aorta, leaving the heart¦La aorta, al salir del corazón
The pressure in the arteries as the ventricles squeeze¦La presión en las arterias al contraerse los ventrículos
The number of heartbeats in one minute of exercise¦Los latidos en un minuto de ejercicio
The pressure while the heart relaxes between beats¦La presión mientras el corazón se relaja entre latidos
The pressure in the veins that lead to the heart¦La presión en las venas que llegan al corazón
`);
