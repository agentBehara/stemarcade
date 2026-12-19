/* Real-world game csmap (H151, Career Case File: Map Maker): play-screen text in Spanish. Fictional Orange and Purple parties only. */
PLAY('es', `
@csmap
h¦En cada distrito el lado perdedor desperdicia todos sus votos y el ganador solo los votos por encima de la mitad (10 de 20). Suma los votos desperdiciados de cada partido en todos los distritos, luego réstalos y divide entre todos los votos.
1¦Expediente: el mapa de votantes¦<b>Expediente:</b> un estado de <b>100</b> votantes debe dividirse en <b>5</b> distritos de <b>20</b>. Eres <b>comisionado de redistribución sin partido</b>. En el mapa, <b>60</b> votantes apoyan al ficticio Partido Naranja y <b>40</b> al ficticio Partido Morado. ¿Qué porcentaje del voto estatal tiene el Partido Naranja?¦porcentaje = 60 ÷ 100 × 100 % = 60 %. El Morado tiene 40 ÷ 100 × 100 % = 40 %, y 60 + 40 = 100 %.
2¦Borrador: Mapa A¦El borrador <b>Mapa A</b> divide el estado en <b>5</b> distritos de <b>20</b>. En cada distrito el Naranja tiene <b>12</b> votantes y el Morado <b>8</b>, y cada distrito elige al partido con más votos. ¿Cuántos de los 5 distritos gana el Naranja?¦12 es más que 8 en los 5 distritos, así que el Naranja gana 5 de 5 escaños: el 100 % de los escaños con el 60 % de los votos. Comprueba: 5 × 12 = 60 votantes naranjas y 5 × 8 = 40 votantes morados.
3¦Muy repartidos¦En el <b>Mapa A</b>, los <b>40</b> votantes del Morado se reparten de modo que cada distrito tiene <b>8</b>, nunca suficientes para ganar. ¿Cómo llaman los cartógrafos electorales a repartir los votantes de un grupo en pequeñas porciones entre muchos distritos?¦La dispersión (cracking) divide a un grupo para que se quede corto en todas partes: 8 de 20 pierde en los 5 distritos. El método opuesto, la concentración (packing), mete a un grupo en unos pocos distritos que gana por enormes márgenes. En ambos casos, los votos de ese grupo eligen menos representantes de lo que sugieren sus números.
4¦Votos desperdiciados¦Un voto se <b>desperdicia</b> si va al lado perdedor, o al ganador por encima de <b>10</b>, la mitad de un distrito de 20 votantes. En el <b>Mapa A</b>, el Naranja gana cada distrito <b>12</b> a <b>8</b>. ¿Cuántos votos morados se desperdician en total en el Mapa A?¦El Morado pierde los 5 distritos, así que todos sus votos se desperdician: 5 × 8 = 40. El Naranja solo desperdicia los votos por encima de la mitad: 12 − 10 = 2 por distrito, así que 5 × 2 = 10.
5¦La brecha de eficiencia¦La <b>brecha de eficiencia</b> = (diferencia de votos desperdiciados) ÷ (todos los votos) × 100 %. En el <b>Mapa A</b>, el Naranja desperdicia <b>10</b> votos y el Morado <b>40</b>, de <b>100</b> votos. ¿Cuál es la brecha de eficiencia del Mapa A?¦brecha = (40 − 10) ÷ 100 × 100 % = 30 %, a favor del Naranja: los votos morados se desperdiciaron mucho más a menudo, así que el Naranja convirtió sus votos en escaños con mucha más eficiencia.
6¦Borrador: Mapa B¦El borrador <b>Mapa B</b> usa los mismos <b>100</b> votantes. El Naranja gana <b>3</b> distritos por <b>16</b> a <b>4</b>, y el Morado gana <b>2</b> distritos por <b>14</b> a <b>6</b>. Cuenta los votos desperdiciados de cada partido y halla la brecha de eficiencia del Mapa B.¦El Naranja desperdicia 3 × (16 − 10) = 18 donde gana y 2 × 6 = 12 donde pierde: 30. El Morado desperdicia 3 × 4 = 12 más 2 × (14 − 10) = 8: 20. brecha = (30 − 20) ÷ 100 × 100 % = 10 %, ahora ligeramente a favor del Morado.
7¦La comisión decide¦Compara los borradores. <b>Mapa A</b>: el Naranja gana los <b>5</b> escaños y la brecha es <b>30 %</b>. <b>Mapa B</b>: el Naranja gana <b>3</b> escaños, el Morado <b>2</b>, y la brecha es <b>10 %</b>. El estado vota <b>60 %</b> a <b>40 %</b>. ¿Qué borrador es la opción más justa?¦El Mapa B convierte el 60 % y el 40 % de los votos en 3 de 5 y 2 de 5 escaños (60 % y 40 %), con la brecha menor, 10 % frente a 30 %. El Mapa A da al Naranja todos los escaños aunque el 40 % votó Morado. Ambos borradores usan franjas igual de compactas, así que la forma sola no permite distinguirlos; las comisiones también valoran mantener unidas las comunidades, y hay quien prefiere distritos reñidos y competitivos como los del Mapa A, de modo que estos objetivos pueden chocar entre sí.
8¦La lección¦Algunos estados encargan ahora el trazado de mapas a comisiones <b>independientes</b> o <b>bipartidistas</b> en lugar de a los legisladores que se presentarán en esos distritos. ¿Qué buscan esas comisiones?¦Las comisiones acuerdan sus reglas antes de trazar: distritos de igual población, formas compactas, comunidades unidas y ningún favor a ningún partido. Publican borradores y medidas como la brecha de eficiencia para que el público pueda revisarlos. Las reglas pueden chocar, así que los compromisos se sopesan abiertamente.
`);
LABELS('es', `
Orange statewide share (%)¦Naranja en el estado (%)
Map A districts won by Orange¦Mapa A: gana el Naranja
Purple wasted votes in Map A¦Mapa A: desperdicio morado
Map A efficiency gap (%)¦brecha del Mapa A (%)
Map B efficiency gap (%)¦brecha del Mapa B (%)
Orange Party¦Partido Naranja
Purple Party¦Partido Morado
seats¦escaños
Orange share of all votes¦porcentaje del Naranja en todos los votos
Map A¦Mapa A
Map B¦Mapa B
Purple wasted votes¦votos morados desperdiciados
efficiency gap¦brecha de eficiencia
Packing¦Concentración
Cracking¦Dispersión
Balancing¦Equilibrio
Rounding¦Redondeo
Map A: Orange won more votes¦Mapa A: el Naranja tuvo más votos
Map B: seats follow the votes¦Mapa B: los escaños siguen los votos
Map A: every district is close¦Mapa A: todos los distritos son reñidos
Neither: the shapes are the same¦Ninguno: las formas son iguales
More seats for the party in power¦Más escaños para el partido gobernante
Fair rules agreed before drawing¦Reglas justas acordadas antes de trazar
Equal seats for each party, always¦Siempre igual número de escaños por partido
As many safe districts as possible¦Tantos distritos seguros como se pueda
`);
