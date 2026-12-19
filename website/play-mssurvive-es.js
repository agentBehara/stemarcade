/* Middle-school game mssurvive (H134, survival tricks): play-screen text in Spanish. */
PLAY('es', `
@mssurvive
h¦Para la sal, halla la parte que pasa (100 % menos la parte retenida) y multiplica. Para las mitades, cuenta cuántas veces cabe el tiempo de reducción a la mitad en los años y divide entre dos esas veces. Para el crecimiento, multiplica la rapidez por el tiempo. En las preguntas de «por qué», piensa qué le falta al ser vivo y cómo lo resuelve su truco.
1¦Fuera la sal¦El agua de mar de un manglar tiene <b>35 g</b> de sal en cada litro. Cuando el agua entra en sus raíces, el mangle deja fuera el <b>90 %</b> de la sal. ¿Cuántos gramos de sal por litro llegan a la <b>savia</b> del árbol?¦Las raíces dejan pasar 100 % − 90 % = 10 % de la sal: 35 × (1 − 0.9) = 35 × 0.1 = 3.5 g por litro. La savia es diez veces menos salada que el mar, así que el árbol aún puede usar el agua.
2¦Raíces que asoman¦Alrededor de un mangle, cientos de <b>raíces respiratorias</b> con forma de lápiz salen hacia arriba del barro, y la marea las cubre dos veces al día. ¿Por qué necesita el árbol raíces así?¦Las células de la raíz necesitan oxígeno para respirar (sacar energía del alimento), pero el barro encharcado casi no tiene. Las raíces respiratorias tienen poros diminutos que toman aire con la marea baja y lo pasan a las raíces enterradas en el barro.
3¦Hojas saladas¦En algunas hojas de mangle se ven diminutos <b>cristales de sal</b> blancos, incluso en hojas altas adonde nunca llega la espuma del mar, y vuelven a aparecer después de que la lluvia los lava. ¿De dónde sale esa sal?¦Algunos mangles, como el mangle gris, tienen glándulas de sal en las hojas que expulsan la sal sobrante a la superficie; el agua se evapora y deja cristales. Junto con las raíces que filtran la sal, esto mantiene baja la sal de la savia.
4¦Despierta, semilla¦Una semilla de frijol puede pasar años en un sobre seco sin cambiar. Está <b>latente</b>: viva, pero en reposo. ¿Qué necesita para despertar y empezar a crecer (germinar)?¦Una semilla germina cuando absorbe agua, tiene oxígeno para respirar y está a la temperatura adecuada. Al principio la mayoría no necesita tierra ni luz: la reserva de alimento de dentro alimenta a la plantita hasta que sus primeras hojas pueden fabricar alimento.
5¦El banco de semillas¦Un banco de semillas prueba un lote: hoy germina el <b>80 %</b> de las semillas. Guardadas, la parte que aún germina <b>se reduce a la mitad cada 10 años</b>. ¿Qué porcentaje germinará después de <b>30 años</b>?¦30 años son 30 ÷ 10 = 3 mitades: 80 % → 40 % → 20 % → 10 %. Con la fórmula: 80 × (1/2)³ = 80 ÷ 8 = 10 %. Los bancos de semillas las guardan frías y secas para frenar esta pérdida.
6¦La semilla más antigua¦En una antigua vasija de una fortaleza en un desierto seco se halló una semilla de palmera datilera de unos <b>2000 años</b>. Los científicos la plantaron y <b>brotó</b>. ¿Cómo pudo una semilla seguir viva tanto tiempo?¦Una semilla latente está seca y sus células casi no trabajan, así que gasta casi nada de energía y su reserva de alimento dura muchísimo. La vasija seca, fresca y oscura la frenó todavía más. Cuando tuvo agua, oxígeno y calor, despertó.
7¦Setas después de la lluvia¦Tras una noche de lluvia fuerte aparece un círculo de <b>setas</b> en un césped que el día anterior estaba vacío. ¿Cómo pudieron salir tan rápido?¦Un hongo vive sobre todo como micelio, una red de hilos finos escondida en el suelo que se alimenta de hojas y raíces muertas. Tras la lluvia bombea agua rápidamente a una seta, su cuerpo fructífero, que sale hacia arriba para esparcir esporas. Los hongos no son plantas y no tienen semillas.
8¦Un sombrero que crece¦Tras la lluvia, el sombrero de una seta se ensancha <b>2 cm cada hora</b> a medida que le llega agua de los hilos de abajo. ¿Cuántos centímetros se ensancha el sombrero en <b>3 horas</b>?¦Ensanchamiento = rapidez × tiempo = 2 cm por hora × 3 horas = 6 cm. Una seta crece tan rápido porque sus células ya están hechas: el micelio sobre todo las llena de agua.
`);
LABELS('es', `
salt reaching the sap (g/L)¦sal que llega a la savia (g/L)
seeds that sprout (%)¦semillas que germinan (%)
cap widens by (cm)¦ensanche del sombrero (cm)
sea water¦agua de mar
sap¦savia
mud¦barro
seed coat¦cubierta
food store¦reserva de alimento
embryo¦embrión
today¦hoy
after 30 years¦después de 30 años
mycelium¦micelio
They drink fresh rainwater from the air¦Beben agua de lluvia del aire
They push extra salt out of the tree¦Expulsan la sal sobrante del árbol
The wet mud holds almost no oxygen¦El barro mojado casi no tiene oxígeno
They catch food carried in by the tide¦Atrapan el alimento que trae la marea
Sea spray that dried on the leaf¦Espuma de mar que se secó en la hoja
Salt glands push extra salt out¦Glándulas de sal expulsan la sobrante
The leaf makes salt from sunlight¦La hoja fabrica sal con la luz del sol
Insects leave it behind on the leaf¦Los insectos la dejan sobre la hoja
Water, oxygen, the right temperature¦Agua, oxígeno y buena temperatura
Soil, bright sunlight and fertiliser¦Tierra, sol intenso y mucho abono
Sunlight, rich soil and a gentle wind¦Sol, tierra fértil y un viento suave
Light, soil and plenty of plant food¦Luz, tierra y mucho alimento vegetal
It kept growing slowly all that time¦Siguió creciendo despacio todo ese tiempo
It made its own food inside the jar¦Fabricó su propio alimento en la vasija
Its coat let in fresh water each year¦Su cubierta dejó entrar agua cada año
Dormant, it used almost no energy¦Latente, gastó casi nada de energía
Plant seeds in the soil sprouted overnight¦Semillas del suelo brotaron en una noche
Fungus threads were already underground¦Hilos del hongo ya estaban bajo tierra
Spores in the raindrops grew overnight¦Esporas de la lluvia crecieron en una noche
The rain turned dead leaves into mushrooms¦La lluvia volvió setas las hojas muertas
`);
