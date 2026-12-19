/* High-school chemistry game hsbondprop (H162, bonds to properties): play-screen text in Spanish. */
PLAY('es', `
@hsbondprop
h¦Primero iguala las unidades: 1 cm³ = 1000 mm³, 1 m² = 10 000 cm², 1 cm = 10 000 000 nm y 1 kJ = 1000 J. El volumen no cambia cuando un metal se estira o se golpea.
1¦Hilo de cobre¦Un hilo <b>sólido</b> de cobre une una pila con una bombilla, y la bombilla se enciende. ¿Qué lleva la carga a través del cobre sólido?¦En un metal los electrones externos dejan sus átomos y forman un mar de electrones deslocalizados alrededor de iones + fijos. Al conectar la pila, estos electrones libres avanzan por el hilo y llevan la corriente; los iones solo vibran en su sitio.
2¦Sal y corriente¦El <b>cloruro de sodio</b> sólido no conduce la electricidad, pero la misma sal conduce cuando está <b>fundida</b> o <b>disuelta</b> en agua. ¿Por qué?¦La carga la llevan los iones Na⁺ y Cl⁻. En la red sólida cada ion está sujeto en su sitio por sus vecinos, así que no puede fluir carga; cuando la sal se funde o se disuelve, los iones quedan libres para moverse hacia los electrodos. Los compuestos iónicos no tienen electrones libres, y el agua pura conduce muy poco.
3¦¿Se rompe o se dobla?¦Golpea un cristal de sal con un martillo y se <b>hace añicos</b>; golpea un bloque de cobre y solo se <b>dobla</b>. ¿Por qué la diferencia?¦El golpe desplaza una capa de la red iónica la distancia de un ion, así que + queda junto a + y − junto a −; se repelen y el cristal se parte por ese plano. En un metal las capas de iones + se deslizan unas sobre otras y el mar de electrones las sigue uniendo, así que el metal se dobla en vez de romperse.
4¦Estira un hilo¦El cobre es <b>dúctil</b>. Un bloque de cobre de <b>1 cm³</b> (1000 mm³) se estira hasta formar un hilo de sección <b>0.01 mm²</b>. Ajusta la longitud del hilo en metros.¦El volumen no cambia, así que longitud = volumen ÷ sección = 1000 ÷ 0.01 = 100 000 mm, y 100 000 ÷ 1000 = 100 m de hilo a partir de un cubo del tamaño de un terrón de azúcar.
5¦Bátelo fino¦El oro es el metal más <b>maleable</b>. <b>1.93 g</b> de oro (densidad <b>19.3 g/cm³</b>) se baten hasta formar una lámina que cubre <b>1 m²</b> (10 000 cm²). Ajusta el grosor de la lámina en nanómetros (1 cm = 10 000 000 nm).¦Volumen = masa ÷ densidad = 1.93 ÷ 19.3 = 0.1 cm³. Grosor = volumen ÷ área = 0.1 ÷ 10 000 = 0.00001 cm, y 0.00001 × 10 000 000 = 100 nm, solo unos cientos de átomos de grosor.
6¦Calienta la sartén¦Los metales son buenos conductores del calor. Una sartén de aluminio de <b>1 kg</b> (c = <b>900 J/kg°C</b>) se calienta de <b>20 °C</b> a <b>120 °C</b>. Ajusta el calor que absorbe, en kJ.¦Q = mcΔT = 1 × 900 × (120 − 20) = 900 × 100 = 90 000 J = 90 kJ. Usar 120 °C en lugar del aumento de 100 °C daría 108 kJ.
7¦Sal en agua¦Muchos compuestos iónicos se disuelven en agua. Unos <b>36 g</b> de cloruro de sodio se disuelven en <b>100 g</b> de agua a 20 °C. ¿Cuánto puede disolverse en <b>250 g</b> de agua a la misma temperatura?¦La solubilidad crece en proporción a la masa de agua: 36 × (250 ÷ 100) = 36 × 2.5 = 90 g. No todos los compuestos iónicos se disuelven: el carbonato de calcio (la tiza) apenas lo hace.
8¦El metal raro¦Los metales suelen ser sólidos, brillantes, maleables y buenos conductores, con puntos de fusión altos. ¿Cuál de estos hechos es una <b>excepción</b> a esas reglas habituales?¦El mercurio funde a −39 °C, así que es líquido a temperatura ambiente, aunque sigue brillando y conduciendo. Que el cobre conduzca, que el oro sea maleable y que el hierro funda a 1538 °C es lo que los metales suelen hacer. El sodio y el potasio también son excepciones: son blandos y funden por debajo de 100 °C.
`);
LABELS('es', `
wire length (m)¦longitud del hilo (m)
leaf thickness (nm)¦grosor de la lámina (nm)
heat taken (kJ)¦calor absorbido (kJ)
salt that dissolves (g)¦sal que se disuelve (g)
Its + ions move along the wire¦Sus iones + avanzan por el hilo
Delocalised electrons move freely¦Se mueven electrones deslocalizados
Shared electron pairs hop along¦Saltan pares de electrones compartidos
Its atoms are packed very closely¦Sus átomos están muy apretados
Melting frees electrons from the ions¦Al fundirse, los iones sueltan electrones
Its ions can only move in a liquid¦Sus iones solo se mueven en un líquido
Water alone carries the current¦Solo el agua lleva la corriente
Heating gives the ions extra charge¦Calentar da a los iones más carga
Ionic bonds are weaker than metal bonds¦Los enlaces iónicos son más débiles que los metálicos
A shift puts like charges side by side¦Un desplazamiento junta cargas iguales
Copper ions carry no electric charge¦Los iones de cobre no tienen carga eléctrica
Salt crystals are full of air holes¦Los cristales de sal están llenos de huecos de aire
Copper conducts electricity¦El cobre conduce la electricidad
Gold can be hammered thin¦El oro se puede batir muy fino
Mercury is liquid at 25 °C¦El mercurio es líquido a 25 °C
Iron melts at 1538 °C¦El hierro funde a 1538 °C
copper wire¦hilo de cobre
solid salt¦sal sólida
molten salt¦sal fundida
salt solution¦disolución de sal
salt crystal¦cristal de sal
copper block¦bloque de cobre
metal ion¦ion metálico
free electron¦electrón libre
`);
