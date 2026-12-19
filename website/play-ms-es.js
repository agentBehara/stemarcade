/* Middle-school games, batch 1 (maths topics 1–17): play-screen text in Spanish. */
PLAY('es', `
@msbig
h¦Para redondear, mira la cifra que está justo a la derecha del lugar al que redondeas. Para estimar un producto, redondea primero los dos números.
1¦Cuenta a los aficionados¦Una ciudad tiene <b>48,650</b> aficionados al críquet. Redondea a la <b>unidad de millar más cercana</b>.¦La cifra de las centenas es 6, que es 5 o más, así que 48,650 se redondea hacia arriba a 49,000.
2¦Asientos del estadio¦El estadio tiene <b>38 bloques</b> con <b>512 asientos</b> cada uno. Estima el total redondeando a <b>40 × 500</b>.¦40 × 500 = 20,000. La respuesta exacta es 19,456, así que la estimación es buena.
3¦¿Cuánto vale el 4?¦La taquilla vendió <b>7,345,210</b> boletos en diez años. ¿Cuál es el <b>valor de la cifra 4</b> en ese número?¦El 4 está en el lugar de las decenas de millar, así que vale 4 × 10,000 = 40,000.
4¦¿Cuántos partidos?¦El estadio tiene <b>20,000</b> asientos. Unos <b>49,000</b> aficionados quieren ver un partido cada uno. ¿Cuál es el <b>menor número de partidos</b> necesario?¦Dos partidos dan solo 40,000 asientos. Tres partidos dan 60,000, que alcanza.
@msfactor
h¦"¿Cuándo vuelven a coincidir?" es una pregunta de m.c.m. "¿Cuál es el grupo igual más grande?" es una pregunta de m.c.d.
1¦Dos rutas de autobús¦La ruta A sale cada <b>12 minutos</b> y la ruta B cada <b>18 minutos</b>. Las dos salen a las 8:00. ¿Después de cuántos minutos <b>vuelven a salir juntas</b>?¦Múltiplos de 12: 12, 24, 36. Múltiplos de 18: 18, 36. El primer número que está en las dos listas es 36.
2¦Paquetes escolares¦Tienes <b>48 bolígrafos</b> y <b>60 cuadernos</b>. Quieres paquetes idénticos <b>sin que sobre nada</b>. ¿Cuál es el <b>mayor número de paquetes</b>?¦El m.c.d. de 48 y 60 es 12. Cada paquete lleva 4 bolígrafos y 5 cuadernos.
3¦Andén primo¦Los andenes de la terminal llevan <b>números primos</b>. ¿Cuál es el <b>menor primo mayor que 20</b>?¦21 = 3 × 7 y 22 = 2 × 11 no son primos. 23 no tiene más divisores que 1 y 23.
4¦Tres luces de señal¦Tres luces parpadean cada <b>4 s</b>, <b>6 s</b> y <b>10 s</b>. Ahora parpadean juntas. ¿Después de cuántos segundos <b>vuelven a parpadear todas juntas</b>?¦El m.c.m. de 4, 6 y 10 es 60: es el primer número que está en las tres tablas.
@msfrac
h¦Primero corta todo en partes del mismo tamaño. Después cuenta las partes.
1¦Partes iguales¦<b>3 pizzas</b> se cortan en <b>8 porciones</b> cada una. <b>6 amigos</b> las reparten por igual. ¿Cuántas <b>porciones</b> recibe cada amigo?¦3 × 8 = 24 porciones. 24 ÷ 6 = 4 porciones cada uno, que es media pizza.
2¦¿Cuánto se comieron?¦Asha comió <b>1/2</b> de una pizza y Ravi comió <b>1/4</b> de la misma pizza. ¿Cuántos <b>octavos</b> se comieron en total?¦1/2 = 4/8 y 1/4 = 2/8, así que 4/8 + 2/8 = 6/8 (que es 3/4).
3¦La misma cantidad, más porciones¦Una receta necesita <b>2/3</b> de un pastel. El pastel está cortado en <b>12</b> trozos. ¿Cuántos trozos son? (2/3 = ?/12)¦3 × 4 = 12, así que multiplica también el numerador por 4: 2 × 4 = 8. Entonces 2/3 = 8/12.
4¦¿Cuánto queda?¦Una jarra está llena hasta <b>3/4</b> de jugo. Sirves <b>1/3</b> de jarra. ¿Cuántos <b>doceavos</b> de jarra quedan? (3/4 − 1/3 = ?/12)¦3/4 = 9/12 y 1/3 = 4/12. 9/12 − 4/12 = 5/12.
@msrecipe
h¦"De" significa multiplicar. "¿Cuántos trozos de tamaño … caben?" significa dividir.
1¦Cocina para ocho¦Una receta para <b>4 personas</b> usa <b>3/4 de taza</b> de arroz. ¿Cuántas tazas necesitas para <b>8 personas</b>?¦8 personas es el doble de 4, así que 2 × 3/4 = 6/4 = 1 1/2 tazas.
2¦Cocina para diez¦Una sopa para <b>4 personas</b> usa <b>2 tazas</b> de lentejas. ¿Cuántas tazas necesitas para <b>10 personas</b>?¦Cada persona necesita 2 ÷ 4 = 1/2 taza. 10 × 1/2 = 5 tazas.
3¦Corta la cinta¦Una cinta de <b>6 m</b> se corta en trozos de <b>3/4 m</b>. ¿Cuántos trozos salen?¦6 ÷ 3/4 = 6 × 4/3 = 8 trozos.
4¦Parte de una parte¦Una bolsa tiene <b>3/4 kg</b> de harina. Un pastel usa <b>2/3 de la bolsa</b>. ¿Cuántos kilogramos son?¦2/3 × 3/4 = 6/12 = 1/2 kg.
@msdec
h¦Alinea los puntos decimales antes de sumar o restar. Rellena los lugares vacíos con 0.
1¦Suma la cuenta¦Tu canasta tiene artículos de <b>12.50</b>, <b>7.25</b> y <b>3.40</b>. ¿Cuál es el <b>total</b>?¦12.50 + 7.25 = 19.75, y 19.75 + 3.40 = 23.15.
2¦Cuenta el cambio¦La cuenta es de <b>23.15</b> y pagas con un billete de <b>50</b>. ¿Cuánto <b>cambio</b> debes recibir?¦50.00 − 23.15 = 26.85.
3¦¿Cuánto vale el 7?¦Una bolsa de nueces pesa <b>3.47 kg</b>. ¿Cuál es el <b>valor de la cifra 7</b>?¦El 7 está en el lugar de las centésimas: 7 × 0.01 = 0.07.
4¦Final de fotografía¦Dos corredores llegan en <b>12.4 s</b> y <b>11.85 s</b>. ¿Por cuántos segundos ganó el más rápido?¦Escribe 12.4 como 12.40. Entonces 12.40 − 11.85 = 0.55 s.
@msfuel
h¦Costo = cantidad × precio de uno. Estima primero con números redondos para detectar un punto mal puesto.
1¦Fruta para el camino¦Las manzanas cuestan <b>3.20 por kg</b>. Compras <b>2.5 kg</b>. ¿Cuánto pagas?¦2.5 × 3.20 = 8.00. (Comprueba: 2 kg cuestan 6.40 y medio kg cuesta 1.60.)
2¦Litros necesarios¦El viaje es de <b>240 km</b>. El auto recorre <b>16 km con cada litro</b>. ¿Cuántos litros de combustible necesita?¦240 ÷ 16 = 15 litros.
3¦Cuenta del combustible¦El combustible cuesta <b>1.60 por litro</b> y necesitas <b>15 litros</b>. ¿Cuánto es la cuenta?¦15 × 1.60 = 24.00.
4¦Cambia tu dinero¦Un dólar vale <b>83.5 rupias</b>. ¿Cuántas rupias recibes por <b>20 dólares</b>?¦20 × 83.5 = 1670 rupias.
@mslift
h¦Imagina una recta numérica. Empieza en el primer número; sube para + y baja para −.
1¦Baja al estacionamiento¦El ascensor está en el <b>piso 3</b>. Baja <b>5 pisos</b>. ¿En qué piso está ahora? (La planta baja es 0 y los sótanos son negativos.)¦3 − 5 = −2: dos pisos bajo tierra.
2¦Mañana fría¦Al amanecer había <b>−4 °C</b>. Al mediodía la temperatura había <b>subido 9 grados</b>. ¿Cuál es la temperatura al mediodía?¦−4 + 9 = 5 °C.
3¦¿Qué tan lejos?¦El gimnasio está en el <b>piso −3</b> y el cine en el <b>piso 6</b>. ¿Cuántos pisos recorre el ascensor entre ellos?¦6 − (−3) = 9. Cuenta: 3 pisos hasta la planta baja y luego 6 más.
4¦Dinero de bolsillo¦Tienes <b>20</b> en tu cuenta y gastas <b>35</b>. ¿Cuál es tu saldo ahora?¦20 − 35 = −15. Debes 15.
@msledger
h¦Signos iguales dan un producto positivo. Signos distintos dan un producto negativo.
1¦Una semana en la tienda¦Los resultados diarios de la tienda son <b>+120, −45, −30, +60, −80</b>. ¿Cuál es el <b>total</b> de la semana?¦Ganancias: 120 + 60 = 180. Pérdidas: 45 + 30 + 80 = 155. 180 − 155 = 25.
2¦Cuatro días malos¦Un puesto <b>pierde 15</b> cada día durante <b>4 días</b>. ¿Cuál es el cambio total? (4 × −15)¦4 × (−15) = −60. Signos distintos dan una respuesta negativa.
3¦Submarino en descenso¦La profundidad de un submarino cambia <b>−72 m</b> en <b>8 minutos</b> a ritmo constante. ¿Cuál es el cambio <b>cada minuto</b>?¦−72 ÷ 8 = −9 m cada minuto.
4¦Deudas canceladas¦Un amigo <b>cancela 3 deudas de 5</b> que le debías. ¿Cuánto sube tu dinero? (−3 × −5)¦(−3) × (−5) = +15. Quitar deudas te deja mejor.
@mspower
h¦Cuenta cuántos lugares se mueve el punto decimal. A la izquierda para números grandes (potencia positiva), a la derecha para números diminutos (potencia negativa).
1¦Bacterias que se duplican¦Una bacteria <b>se duplica cada hora</b>. ¿Cuántas hay después de <b>5 horas</b>? (2⁵)¦2 × 2 × 2 × 2 × 2 = 32.
2¦Distancia a la Luna¦La Luna está a unos <b>384,000 km</b>. Escrito como <b>3.84 × 10ⁿ</b>, ¿cuánto vale <b>n</b>?¦Mueve el punto 5 lugares a la izquierda: 384,000 = 3.84 × 10⁵.
3¦Ancho de un virus¦Un virus mide unos <b>0.0000001 m</b> de ancho. Escrito como <b>10ⁿ</b> metros, ¿cuánto vale <b>n</b>?¦El 1 está en el 7.º lugar decimal, así que el ancho es 10⁻⁷ m.
4¦Multiplica las potencias¦Una ciudad tiene <b>10³</b> calles con <b>10⁴</b> ladrillos en cada muro. El total es 10³ × 10⁴ = <b>10ⁿ</b>. ¿Cuánto vale <b>n</b>?¦Suma los exponentes: 3 + 4 = 7. Eso es 10,000,000.
@msroot
h¦De lado a área: multiplica el lado por sí mismo. De área a lado: ¿qué número multiplicado por sí mismo da el área?
1¦Cerca el jardín¦Un jardín <b>cuadrado</b> tiene un área de <b>144 m²</b>. ¿Cuánto mide cada <b>lado</b>?¦12 × 12 = 144, así que √144 = 12 m.
2¦Tanque de agua¦Un tanque con forma de <b>cubo</b> contiene <b>27 m³</b> de agua. ¿Cuánto mide cada <b>arista</b>?¦3 × 3 × 3 = 27, así que ∛27 = 3 m.
3¦Pon baldosas en el salón¦Un salón <b>cuadrado</b> tiene lados de <b>15 m</b>. ¿Cuál es su <b>área</b>?¦15 × 15 = 225 m².
4¦Caja de embalaje¦Una caja con forma de <b>cubo</b> tiene aristas de <b>4 cm</b>. ¿Cuál es su <b>volumen</b>?¦4 × 4 × 4 = 64 cm³.
@msdiag
h¦Busca los cuadrados perfectos a cada lado. La raíz está entre sus raíces cuadradas.
1¦Entre dos números enteros¦<b>√50</b> está entre 7 y 8, porque 7² = 49 y 8² = 64. Estima √50 con <b>un decimal</b>.¦7.1² = 50.41 está muy cerca de 50, así que √50 ≈ 7.1.
2¦Cerca a través del terreno¦Un terreno <b>cuadrado</b> tiene lados de <b>10 m</b>. Una cerca va por su <b>diagonal</b>. ¿Cuánto mide la cerca, con un decimal? (√200)¦diagonal = 10 × √2 ≈ 10 × 1.41 = 14.1 m.
3¦Una vuelta de la rueda¦Una rueda tiene un <b>diámetro de 2 m</b>. Usando <b>π ≈ 3.14</b>, ¿cuánto avanza en <b>una vuelta completa</b>?¦circunferencia = π × diámetro = 3.14 × 2 = 6.28 m.
4¦El entero más cercano¦Una escalera debe alcanzar <b>√90 m</b>. ¿A qué <b>número entero</b> se acerca más √90?¦9² = 81 y 10² = 100. 90 está más cerca de 81, y √90 ≈ 9.49, así que el entero más cercano es 9.
@msbinary
h¦Escribe los valores 16, 8, 4, 2, 1 sobre las cifras y suma los que están encendidos.
1¦Tres lámparas¦Una máquina muestra el número binario <b>101</b>. ¿Cuál es en números comunes (base diez)?¦101 = 4 + 0 + 1 = 5.
2¦Cuatro lámparas¦El mensaje es el número binario <b>1101</b>. Descífralo.¦1101 = 8 + 4 + 0 + 1 = 13.
3¦Torre del reloj¦Un reloj antiguo muestra el número romano <b>XIV</b>. ¿Qué número es?¦X = 10 y IV = 4 (uno antes de cinco), así que XIV = 14.
4¦Todas encendidas¦¿Cuál es el <b>mayor número</b> que puedes mostrar con <b>cuatro</b> cifras binarias (1111)?¦1111 = 8 + 4 + 2 + 1 = 15.
@mslock
h¦Escribe el salto entre vecinos. Si los saltos son iguales, sigue sumando. Si no, prueba a multiplicar o busca un patrón en los saltos.
1¦Primer candado¦El candado muestra <b>3, 7, 11, 15, ?</b>. ¿Qué número lo abre?¦Cada número es 4 más que el anterior: 15 + 4 = 19.
2¦Segundo candado¦El candado muestra <b>2, 6, 18, 54, ?</b>. ¿Qué sigue?¦Cada número es 3 veces el anterior: 54 × 3 = 162.
3¦Tercer candado¦El candado muestra <b>1, 4, 9, 16, ?</b>. ¿Qué sigue?¦Son números cuadrados: 1², 2², 3², 4², así que sigue 5² = 25. Los saltos son 3, 5, 7, 9.
4¦Candado maestro¦El candado muestra <b>1, 1, 2, 3, 5, 8, ?</b>. ¿Qué sigue?¦Cada número es la suma de los dos anteriores: 5 + 8 = 13.
@msrate
h¦Divide para hallar la cantidad de una unidad. Luego compara o multiplica.
1¦Precio de un kilogramo¦Una bolsa de <b>5 kg</b> de arroz cuesta <b>60</b>. ¿Cuál es el precio <b>por kg</b>?¦60 ÷ 5 = 12 por kg.
2¦¿Qué paquete es más barato?¦Un paquete de <b>2 kg</b> cuesta <b>26</b> y uno de <b>5 kg</b> cuesta <b>60</b>. ¿Cuál es el precio por kg de la oferta <b>más barata</b>?¦26 ÷ 2 = 13 por kg y 60 ÷ 5 = 12 por kg. El paquete de 5 kg es más barato: 12 por kg.
3¦Velocidad de la furgoneta¦Una furgoneta de reparto recorre <b>150 km</b> en <b>3 horas</b>. ¿Cuál es su velocidad en <b>km por hora</b>?¦150 ÷ 3 = 50 km por hora.
4¦Mezcla de pintura verde¦La pintura verde se hace con azul y amarillo en la razón <b>2 : 3</b>. Usas <b>6 litros de azul</b>. ¿Cuántos litros de <b>amarillo</b> necesitas?¦6 es 3 veces 2, así que el amarillo es 3 veces 3 = 9 litros.
@msmap
h¦Halla el multiplicador para una unidad y luego multiplica.
1¦Planea la caminata¦En el mapa, <b>1 cm representa 5 km</b>. El sendero mide <b>7 cm</b> en el mapa. ¿Cuánto mide el sendero real?¦7 × 5 = 35 km.
2¦Autobús a escala¦Un modelo se construye a escala <b>1 : 50</b>. El autobús real mide <b>10 m (1000 cm)</b>. ¿Cuánto mide el modelo en <b>centímetros</b>?¦1000 cm ÷ 50 = 20 cm.
3¦Más limonada¦Una receta usa <b>3 limones</b> para <b>2 litros</b> de limonada. ¿Cuántos limones necesitas para <b>8 litros</b>?¦8 litros es 4 veces 2 litros, así que 4 × 3 = 12 limones.
4¦Pedido de cuadernos¦<b>6 cuadernos</b> cuestan <b>90</b>. Al mismo precio, ¿cuánto cuestan <b>10 cuadernos</b>?¦Un cuaderno cuesta 90 ÷ 6 = 15. Diez cuestan 10 × 15 = 150.
@mssale
h¦El 10% es una décima parte. Forma otros porcentajes a partir de él: el 20% es el doble, el 5% es la mitad, el 25% es un cuarto del total.
1¦Veinte por ciento menos¦Una mochila cuesta <b>250</b>. La tienda da <b>20% de descuento</b>. ¿Cuál es el <b>precio de oferta</b>?¦El 20% de 250 es 50. 250 − 50 = 200.
2¦Dos ofertas¦La tienda A vende un teléfono a <b>400 con 25% de descuento</b>. La tienda B lo vende a <b>320</b>. ¿Cuál es el <b>precio más bajo</b>?¦Tienda A: el 25% de 400 es 100, así que el precio es 300. Es mejor que 320.
3¦Nota del examen¦Sacaste <b>18 de 24</b> en un examen. ¿Qué <b>porcentaje</b> es?¦18 ÷ 24 = 0.75, que es 75%.
4¦Interés del ahorro¦Pones <b>1000</b> en una cuenta de ahorro que paga <b>5% de interés simple cada año</b>. ¿Cuánto <b>interés</b> ganas en <b>3 años</b>?¦El 5% de 1000 es 50 cada año. 3 × 50 = 150.
@mspump
h¦Primero halla el trabajo total: multiplica los dos números iniciales. Luego divide ese total entre el número nuevo.
1¦El doble de bombas¦<b>4 bombas</b> vacían un sótano inundado en <b>6 horas</b>. ¿Cuánto tardan <b>8 bombas</b>?¦El trabajo es 4 × 6 = 24 horas-bomba. 24 ÷ 8 = 3 horas.
2¦Gánale a la tormenta¦El mismo sótano (24 horas-bomba de trabajo) debe quedar vacío en <b>2 horas</b>. ¿Cuántas bombas necesitas?¦24 ÷ 2 = 12 bombas.
3¦Autobús más rápido¦A <b>60 km/h</b> un viaje dura <b>4 horas</b>. ¿Cuánto dura a <b>80 km/h</b>?¦Distancia = 60 × 4 = 240 km. 240 ÷ 80 = 3 horas.
4¦Más trabajadores¦<b>6 trabajadores</b> construyen un muro en <b>10 días</b>. ¿Cuántos días necesitan <b>15 trabajadores</b>?¦El trabajo es 6 × 10 = 60 días-trabajador. 60 ÷ 15 = 4 días.
`);
LABELS('es', `
fans, to the nearest thousand¦aficionados, al millar más cercano
estimated seats¦asientos estimados
value of the 4¦valor del 4
matches¦partidos
minutes¦minutos
kits¦paquetes
platform number¦número de andén
seconds¦segundos
slices each¦porciones para cada uno
eighths eaten¦octavos comidos
pieces out of 12¦trozos de 12
twelfths left¦doceavos que quedan
cups of rice¦tazas de arroz
cups of lentils¦tazas de lentejas
pieces¦trozos
kg of flour¦kg de harina
total¦total
change¦cambio
value of the 7¦valor del 7
cost¦costo
litres¦litros
fuel cost¦costo del combustible
rupees¦rupias
floor¦piso
temperature (°C)¦temperatura (°C)
floors travelled¦pisos recorridos
balance¦saldo
total for the week¦total de la semana
total change¦cambio total
change per minute (m)¦cambio por minuto (m)
change in your money¦cambio en tu dinero
bacteria¦bacterias
power n¦potencia n
side (m)¦lado (m)
edge (m)¦arista (m)
area (m²)¦área (m²)
volume (cm³)¦volumen (cm³)
estimate of √50¦estimación de √50
diagonal (m)¦diagonal (m)
distance (m)¦distancia (m)
whole number¦número entero
your number¦tu número
next number¦número siguiente
price per kg¦precio por kg
lower price per kg¦precio más bajo por kg
speed (km/h)¦velocidad (km/h)
yellow (litres)¦amarillo (litros)
real distance (km)¦distancia real (km)
model length (cm)¦largo del modelo (cm)
lemons¦limones
cost of 10¦costo de 10
sale price¦precio de oferta
lower price¦precio más bajo
per cent¦por ciento
interest¦interés
hours¦horas
pumps¦bombas
days¦días
`);
