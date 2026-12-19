/* Real-world game spcrrate (H197, cricket overs and run rate): play-screen text in Spanish. */
PLAY('es', `
@spcrrate
h¦Pasa primero los overs del marcador a decimal: cada bola es 1/6 de over, así que .2 significa 2/6 ≈ 0.33 de over. Después divide las carreras entre los overs.
1¦Overs de seis en seis¦El marcador muestra <b>14.3</b> overs. Eso significa <b>14</b> overs completos y <b>3</b> bolas, porque un over tiene <b>6</b> bolas. Escribe 14.3 overs como un número decimal de overs para tus cálculos.¦3 bolas son 3 ÷ 6 = 0.5 de over, así que 14.3 overs = 14 + 0.5 = 14.5 overs. El .3 del marcador cuenta bolas, no décimas.
2¦Cuenta las bolas¦¿Cuántas bolas se han lanzado en <b>14.3</b> overs?¦14 overs completos × 6 = 84 bolas, más 3: 84 + 3 = 87 bolas.
3¦Tasa de carreras actual¦El equipo que batea tiene <b>120</b> carreras después de <b>14.3</b> overs (<b>14.5</b> overs en decimal). Tasa de carreras = carreras ÷ overs. ¿Cuál es la tasa de carreras, con un decimal?¦120 ÷ 14.5 ≈ 8.28, es decir, unas 8.3 carreras por over. Dividir entre 14.3 daría una tasa equivocada.
4¦Tasa necesaria¦Persiguiendo un objetivo de <b>181</b> en <b>20</b> overs, el equipo necesita <b>61</b> carreras más en las últimas <b>33</b> bolas. ¿Cuántas carreras por over necesitan? Pasa primero las bolas a overs.¦33 bolas = 33 ÷ 6 = 5.5 overs. Tasa necesaria = 61 ÷ 5.5 ≈ 11.09, unas 11.1 carreras por over.
5¦Notación del marcador¦¿Cómo muestra un marcador de críquet <b>33</b> bolas en overs?¦33 = 5 × 6 + 3: cinco overs completos y 3 bolas, que se escribe 5.3. En matemáticas son 5.5 overs, pero en un marcador 5.5 significaría 5 overs y 5 bolas.
6¦Strike rate¦Un bateador anota <b>45</b> carreras en <b>30</b> bolas. Strike rate = carreras ÷ bolas × 100, las carreras por cada 100 bolas. ¿Cuál es su strike rate?¦45 ÷ 30 = 1.5 carreras por bola, y 1.5 × 100 = 150 carreras por cada 100 bolas.
7¦Economía¦Un lanzador concede <b>32</b> carreras en <b>4</b> overs. Economía = carreras concedidas ÷ overs lanzados. ¿Cuál es su economía?¦32 ÷ 4 = 8.0 carreras por over. Una economía más baja es mejor para el equipo que lanza.
8¦El último over¦El equipo que batea necesita <b>12</b> carreras en las últimas <b>6</b> bolas. En promedio, ¿cuántas carreras debe anotar en cada bola?¦12 ÷ 6 = 2.0 carreras por bola. En un over completo eso es una tasa de 2 × 6 = 12 carreras por over.
`);
LABELS('es', `
runs¦carreras
overs¦overs
target¦objetivo
need¦faltan
balls left¦bolas restantes
overs left¦overs restantes
balls faced¦bolas recibidas
overs bowled¦overs lanzados
runs conceded¦carreras concedidas
runs in the over¦carreras en el over
overs as a decimal¦overs en decimal
balls bowled¦bolas lanzadas
run rate (runs per over)¦tasa de carreras (carreras por over)
required rate (runs per over)¦tasa necesaria (carreras por over)
strike rate (runs per 100 balls)¦strike rate (carreras por 100 bolas)
economy (runs per over)¦economía (carreras por over)
runs needed per ball¦carreras necesarias por bola
`);
