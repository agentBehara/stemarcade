/* Real-world game hsbearing (H88, bearings): play-screen text in Spanish. */
PLAY('es', `
@hsbearing
h¦Compara primero las dos fuerzas de rozamiento F = μN. Para la vida útil, divide C entre P antes de elevar al cubo. Una hora tiene 60 minutos, así que un eje a n rpm da n × 60 vueltas por hora.
1¦Buje de rueda de coche¦El buje de una rueda de coche debe soportar el <b>peso</b> del coche, que empuja hacia abajo perpendicular al eje, y el <b>empuje lateral</b> a lo largo del eje cuando el coche toma una curva. ¿Qué rodamiento le conviene más?¦El peso es una carga radial y el empuje en las curvas es una carga axial. Los rodillos cónicos ruedan entre pistas en forma de cono, inclinadas, así que una pareja de ellos soporta ambas a la vez. Un rodamiento axial solo soporta carga axial, uno de agujas solo carga radial, y uno lineal sirve para deslizar sobre un riel.
2¦Rodar gana a deslizar¦Un cojinete liso de casquillo (<b>μ = 0.1</b>) y un rodamiento de bolas (<b>μ = 0.002</b>) soportan cada uno una carga de <b>N = 500 N</b>. ¿Cuántos newtons menos de fuerza de rozamiento tiene el rodamiento de bolas?¦F = μN: el casquillo da 0.1 × 500 = 50 N y el rodamiento de bolas 0.002 × 500 = 1 N, así que el de bolas tiene 50 − 1 = 49 N menos de rozamiento, cincuenta veces menos.
3¦Taburete giratorio¦El asiento de un taburete de bar gira alrededor de un eje <b>vertical</b>, y el peso de quien se sienta empuja <b>hacia abajo a lo largo</b> de ese eje. ¿Qué rodamiento soporta esta carga?¦Una carga a lo largo del eje de giro es una carga axial (de empuje). Un rodamiento axial tiene bolas o rodillos entre dos arandelas planas, así que soporta justo ese empuje y deja girar el asiento. Los de agujas soportan cargas radiales, los lineales deslizan sobre rieles y uno de película fluida necesita aceite bombeado.
4¦Vida del rodamiento¦Un rodamiento de bolas tiene una capacidad de carga dinámica <b>C = 20 kN</b> y soporta una carga constante <b>P = 2 kN</b>. Su vida nominal es <b>L10 = (C/P)³</b> millones de vueltas. Ajusta L10.¦C/P = 20 ÷ 2 = 10, y 10³ = 10 × 10 × 10 = 1000 millones de vueltas. L10 significa que el 90 % de esos rodamientos dura al menos eso.
5¦Vida en horas¦Otro rodamiento de bolas tiene <b>C = 12 kN</b>, soporta <b>P = 2 kN</b> y gira a <b>1500 rpm</b>. Halla su vida L10 en horas.¦L10 = (12 ÷ 2)³ = 6³ = 216 millones de vueltas. En una hora da 1500 × 60 = 90 000 vueltas, así que su vida es 216 000 000 ÷ 90 000 = 2400 horas.
6¦Caja de cambios estrecha¦En una caja de cambios compacta, un engranaje pequeño sobre un eje soporta una <b>gran carga radial</b>, pero solo queda un <b>anillo muy fino</b> de espacio entre el eje y el engranaje. ¿Qué rodamiento cabe?¦Las agujas son largas y muy finas, así que un anillo de solo unos milímetros de grosor contiene muchos contactos en línea que se reparten una gran carga radial. Un soporte de pie es una carcasa voluminosa atornillada, un cojinete magnético necesita bobinas y electrónica de control, y uno axial soporta cargas axiales.
7¦El rozamiento se vuelve calor¦La fuerza de rozamiento de un cojinete de casquillo en la superficie del eje es <b>F = 40 N</b>, y la superficie desliza a <b>v = 2.5 m/s</b>. ¿Cuánta potencia se convierte en calor, en vatios?¦P = F v = 40 × 2.5 = 100 W, así que el aceite debe llevarse este calor o el cojinete se recalienta.
8¦Volante de inercia en vacío¦Un volante de inercia que almacena energía gira a <b>decenas de miles de rpm</b> dentro de una cámara de <b>vacío</b>, donde cualquier aceite se evaporaría. ¿Qué cojinete le conviene?¦Los cojinetes magnéticos sostienen el rotor con campos magnéticos sin tocarlo nunca, así que no hay desgaste, ni lubricante que se evapore, y casi no hay pérdidas por rozamiento. Los de película de aceite y los de casquillo necesitan aceite, y los rodillos se gastarían y calentarían a esas velocidades. (Los grandes turbogeneradores, en cambio, usan cojinetes de película fluida.)
`);
LABELS('es', `
weight¦peso
cornering¦en la curva
tight gap¦hueco estrecho
load¦carga
vacuum¦vacío
flywheel¦volante
sleeve bearing¦cojinete de casquillo
ball bearing¦rodamiento de bolas
cage¦jaula
oil film¦película de aceite
friction saved (N)¦rozamiento ahorrado (N)
life (million revs)¦vida (millones de vueltas)
life (hours)¦vida (horas)
power lost (W)¦potencia perdida (W)
Tapered roller bearing¦Rodamiento de rodillos cónicos
Thrust ball bearing¦Rodamiento axial de bolas
Needle roller bearing¦Rodamiento de agujas
Linear bearing¦Rodamiento lineal
Thrust bearing¦Rodamiento axial
Fluid-film bearing¦Cojinete de película fluida
Pillow-block ball bearing¦Rodamiento de bolas con soporte de pie
Magnetic bearing¦Cojinete magnético
Fluid-film (oil) bearing¦Cojinete de película (aceite)
Plain sleeve bearing¦Cojinete liso de casquillo
`);
