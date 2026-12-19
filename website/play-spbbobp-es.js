/* Real-world game spbbobp (H176, batting rates and chances): play-screen text in Spanish. */
PLAY('es', `
@spbbobp
h¦Una tasa es un recuento ÷ las oportunidades. Para "al menos uno" usa 1 − P(ninguno), y multiplica las probabilidades de sucesos independientes.
1¦Promedio de bateo¦Un bateador tiene <b>45 hits</b> en <b>150 turnos al bate</b>. ¿Cuál es su promedio de bateo (hits ÷ turnos al bate)?¦45 ÷ 150 = 0.300: 3 hits de cada 10 turnos al bate.
2¦Llegar a base¦Otro bateador tiene <b>50 hits</b> y <b>25 bases por bolas</b> en <b>175 turnos al bate</b>. Halla su tasa de embasado = (hits + bases por bolas) ÷ (turnos al bate + bases por bolas).¦(50 + 25) ÷ (175 + 25) = 75 ÷ 200 = 0.375.
3¦Slugging¦En <b>160 turnos al bate</b> un bateador tiene <b>30</b> sencillos, <b>10</b> dobles, <b>2</b> triples y <b>8</b> jonrones. Slugging = bases totales ÷ turnos al bate. Hállalo.¦Bases totales = 30 × 1 + 10 × 2 + 2 × 3 + 8 × 4 = 30 + 20 + 6 + 32 = 88. 88 ÷ 160 = 0.55.
4¦Al menos un hit¦Un bateador de <b>0.300</b> (p = 0.3 por turno) batea <b>4</b> veces en un partido. Toma los turnos como independientes. ¿Cuál es la probabilidad de al menos un hit, en %?¦P(ningún hit) = 0.7⁴ = 0.2401. P(al menos uno) = 1 − 0.2401 ≈ 0.76, es decir, un 76 % aproximadamente.
5¦¿Le "toca"?¦Un bateador de <b>0.300</b> lleva <b>4</b> outs seguidos. Un aficionado dice que ya le "toca" un hit. ¿Cuál es la mejor respuesta?¦La pelota y el lanzador no recuerdan los turnos anteriores, así que la probabilidad sigue cerca de 0.3. Los promedios a largo plazo se equilibran a lo largo de cientos de turnos, no compensando una mala racha corta.
6¦Una temporada entera¦En una temporada el bateador tiene <b>600 turnos al bate</b> y mantiene un promedio de <b>0.300</b>. ¿Cuántos hits son, más o menos?¦Hits esperados = n × p = 600 × 0.300 = 180.
7¦Promedio del equipo¦Tres bateadores: <b>0.300</b> en <b>500</b> turnos, <b>0.250</b> en <b>400</b> y <b>0.200</b> en <b>100</b>. ¿Cuál es su promedio de bateo conjunto?¦Hits: 150 + 100 + 20 = 270. Turnos: 500 + 400 + 100 = 1000. 270 ÷ 1000 = 0.27, no la media simple 0.25, porque los bateadores tuvieron distinto número de turnos.
8¦Embasarse y potencia¦Los analistas suelen sumar la tasa de embasado y el slugging (OPS) para valorar a los bateadores. ¿Por qué combinarlos?¦Las carreras necesitan corredores en base y batazos que los traigan a home. Una estadística con las dos partes sigue las carreras anotadas mejor que cada parte por separado.
`);
LABELS('es', `
hits¦hits
at-bats¦turnos al bate
walks¦bases por bolas
singles¦sencillos
doubles¦dobles
triples¦triples
home runs¦jonrones
hit¦hit
no hit¦sin hit
no hit in 4¦ningún hit en 4
out¦out
batting average¦promedio de bateo
on-base rate (OBP)¦tasa de embasado (OBP)
slugging¦promedio de slugging
chance of a hit (%)¦probabilidad de un hit (%)
hits in a season¦hits en una temporada
team average¦promedio del equipo
No: at-bats are independent, about 0.3 each¦No: los turnos son independientes, 0.3 cada uno
Yes: the chance goes up after every single out¦Sí: la probabilidad sube después de cada out que hace
Yes: he must get 3 hits in his next 10 at-bats¦Sí: tiene que dar 3 hits en sus próximos 10 turnos
No: after a long slump the chance drops lower¦No: tras una mala racha larga la probabilidad baja
Together they predict runs better¦Juntos predicen mejor las carreras
Walks almost never lead to runs being scored¦Las bases por bolas casi nunca acaban en carreras
Power only matters in parks at high altitude¦La potencia solo importa en estadios en la altura
Batting average already counts walks and power¦El promedio de bateo ya cuenta bases por bolas y potencia
`);
