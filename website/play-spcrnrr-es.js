/* Real-world game spcrnrr (H198, cricket net run rate): play-screen text in Spanish. */
PLAY('es', `
@spcrnrr
h¦Calcula por separado las dos tasas de carreras, cada una con sus propios overs en decimal, y solo después resta: tasa anotada − tasa concedida.
1¦Un partido¦Tu equipo anota <b>180</b> en sus <b>20</b> overs y después concede <b>150</b> en <b>20</b> overs. NRR = carreras anotadas ÷ overs bateados − carreras concedidas ÷ overs lanzados. ¿Cuál es el NRR de este partido?¦180 ÷ 20 = 9.00 carreras por over anotadas, 150 ÷ 20 = 7.50 concedidas. NRR = 9.00 − 7.50 = +1.50.
2¦Una persecución rápida¦Tus lanzadores dejan al rival en <b>150</b> en <b>20</b> overs, y tus bateadores alcanzan <b>151</b> en solo <b>15</b> overs. ¿Cuál es tu NRR de este partido, con dos decimales?¦Anotadas: 151 ÷ 15 ≈ 10.07 carreras por over. Concedidas: 150 ÷ 20 = 7.50. NRR ≈ 10.07 − 7.50 = +2.57. Perseguir rápido sube la tasa anotada.
3¦Todos eliminados¦Tu equipo queda todo eliminado con <b>120</b> tras <b>16.2</b> overs de un partido de <b>20</b> overs. Para el NRR, ¿cuántos overs cuentan como bateados?¦A un equipo eliminado por completo se le cuenta toda su cuota, así que la entrada cuenta como 20 overs. Si no, quedar eliminado pronto subiría la tasa de forma injusta.
4¦Repartido en la cuota¦Entonces las <b>120</b> carreras de esa entrada se dividen entre los <b>20</b> overs completos. ¿Qué tasa de carreras entra en el NRR?¦120 ÷ 20 = 6.0 carreras por over. Dividir entre los overs realmente bateados daría una tasa más alta e injusta.
5¦Overs en decimal¦En tres partidos tus lanzadores lanzaron <b>20</b>, <b>20</b> y <b>18.4</b> overs, que son <b>58.4</b> overs en el marcador. Escribe 58.4 overs como decimal, con dos decimales.¦58.4 significa 58 overs y 4 bolas. 4 ÷ 6 ≈ 0.67, así que 58.4 overs ≈ 58.67 overs.
6¦NRR de la temporada¦En la temporada tu equipo anotó <b>500</b> carreras en <b>60</b> overs y concedió <b>450</b> carreras en <b>58.4</b> overs. ¿Cuál es el NRR de la temporada, con dos decimales?¦Anotadas: 500 ÷ 60 ≈ 8.33. Concedidas: 450 ÷ 58.67 ≈ 7.67. NRR ≈ 8.33 − 7.67 = +0.66.
7¦Empatados a puntos¦RVK y HCO terminan ambos con <b>8</b> puntos, y solo uno puede llegar a la final. ¿Por qué importó el tamaño de las victorias de cada equipo?¦Los equipos empatados a puntos se ordenan por tasa neta de carreras (NRR). Las victorias amplias y las persecuciones rápidas suben el NRR, así que el margen puede decidir quién llega a la final.
8¦Persigue rápido¦Persiguiendo <b>160</b>, tu equipo quiere una tasa de al menos <b>10</b> carreras por over en este partido para subir su NRR. ¿En cuántos overs como máximo debe llegar a 160?¦Overs = carreras ÷ tasa = 160 ÷ 10 = 16 overs. Terminar antes da una tasa aún más alta.
`);
LABELS('es', `
runs¦carreras
overs¦overs
target¦objetivo
scored¦anotadas
conceded¦concedidas
all out¦todos eliminados
over match¦overs por equipo
team¦equipo
played¦jugados
won¦ganados
points¦puntos
NRR¦NRR
net run rate¦tasa neta de carreras
net run rate (match)¦tasa neta de carreras (partido)
run rate for NRR¦tasa de carreras para el NRR
overs bowled as a decimal¦overs lanzados en decimal
net run rate (season)¦tasa neta de carreras (temporada)
overs to finish the chase¦overs para completar la persecución
The 16.2 overs they batted¦Los 16.2 overs que batearon
16.33 overs, as a decimal¦16.33 overs, en decimal
The full 20 overs¦Los 20 overs completos
10 overs, one for each wicket¦10 overs, uno por cada wicket
Net run rate separates teams level on points¦La tasa neta de carreras desempata a equipos iguales a puntos
Bigger wins earn extra points in the table¦Las victorias amplias dan puntos extra en la tabla
The team that hit more sixes in the season goes through¦Pasa el equipo que pegó más seises en la temporada
Margins only change the players' batting and bowling averages¦Los márgenes solo cambian los promedios de bateo y lanzamiento
`);
