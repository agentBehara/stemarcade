/* Real-world game cscensus (H155, Career Case File: Census Privacy): play-screen text in Spanish. Fictional village and people only. */
PLAY('es', `
@cscensus
h¦La mediana de 3 valores es el del medio, y la suma es la media × 3. Un recuento publicado puede ser como máximo el recuento real más el mayor ruido. Error % = ruido ÷ recuento real × 100 %, y la parte del presupuesto de una tabla = presupuesto total × su fracción.
1¦Expediente: una celda¦<b>Expediente:</b> eres el <b>responsable de datos del censo</b> de la aldea ficticia de Elmvale. Un borrador de tabla cuenta a los <b>15</b> vecinos de Mill Lane por grupo de edad y muestra exactamente <b>1</b> persona de <b>80+</b> años. Todos en la calle saben quién es el vecino de más edad. Si la tabla se publica tal cual, ¿se pueden atribuir a esa persona sus respuestas del censo?¦Sí. Un recuento de 1 señala a una sola persona: cualquiera que conozca la calle puede unir la celda de 80+ con el vecino de más edad y conocer todas las demás respuestas publicadas sobre esa celda. Nunca se imprimieron nombres, y justamente por eso quitar los nombres no basta para proteger a las personas en recuentos pequeños.
2¦Rompecabezas: la edad que falta¦Una tabla publicada de una casa de Elmvale dice que viven <b>3</b> personas: la más joven tiene <b>20</b> años, la mediana de edad es <b>30</b> y la media de edad es <b>40</b>. Reconstruye el registro oculto como un rompecabezas: ¿qué edad tiene la persona mayor?¦La mediana de 3 edades es la del medio, así que las edades son 20, 30 y x. Una media de 40 significa que la suma es 3 × 40 = 120, así que x = 120 − 20 − 30 = 70. Tres estadísticas de aspecto inofensivo reconstruyeron un registro completo.
3¦La prueba de 2010¦En su propia prueba con las tablas publicadas del censo de <b>2010</b>, la Oficina del Censo reconstruyó registros y volvió a identificar datos de alrededor del <b>17 %</b> de la población de EE. UU. A ese ritmo, ¿cuántas personas de un grupo de <b>200</b> serían reidentificadas?¦17 % de 200 = 0.17 × 200 = 34 personas. En todo el país la misma tasa significó decenas de millones de personas, y por eso la Oficina cambió su método para 2020.
4¦Añadir ruido¦La privacidad diferencial añade <b>ruido</b> aleatorio a cada recuento antes de publicarlo. El recuento real de niños de Elmvale es <b>18</b>, y el ruido puede ser cualquier número entero de <b>−2</b> a <b>+2</b>. ¿Cuál es el recuento más alto que podría publicarse?¦máximo = 18 + 2 = 20, y el mínimo es 18 − 2 = 16. Como cualquiera de ellos podría publicarse, nadie puede saber por la tabla si se contó a un niño en particular.
5¦Lugar pequeño, gran error¦Se añade ruido de hasta <b>±2</b> personas a cada recuento. El caserío cercano de Brookend tiene solo <b>20</b> habitantes. Si su recuento publicado se desvía los <b>2</b> completos, ¿cuál es el error como porcentaje de su población real?¦error = 2 ÷ 20 × 100 % = 10 %. En una ciudad de 20 000 habitantes, las mismas 2 personas serían solo 2 ÷ 20 000 × 100 % = 0.01 %.
6¦Repartir el presupuesto¦El presupuesto de pérdida de privacidad ε se reparte entre tablas. Supón un presupuesto total de <b>20</b>, con el <b>85 %</b> para las tablas de personas y el resto para las tablas de viviendas. ¿Cuánto ε reciben las tablas de personas?¦tablas de personas: 0.85 × 20 = 17, así que las tablas de viviendas reciben 20 − 17 = 3. En el censo de 2020 el reparto real fue 17.14 para personas y 2.47 para viviendas, 19.61 en total.
7¦Lo más difícil de proteger¦Se añade el mismo ruido de <b>±2</b> a los recuentos de una aldea de <b>20</b> habitantes y de una ciudad de <b>20 000</b>. Los expertos en privacidad dicen que los lugares pequeños son los más difíciles de proteger. ¿Cuál es la razón principal?¦En un recuento diminuto cada persona destaca, así que un lugar pequeño necesita un ruido grande comparado con sus recuentos. Ese mismo ruido hace que sus cifras sean las menos exactas: 2 de 20 es un error del 10 %, mientras que 2 de 20 000 es mínimo. Los pueblos pequeños y los planificadores pidieron más exactitud, los expertos en privacidad pidieron más protección, y la Oficina tuvo que sopesar ambas cosas.
8¦La lección: el dial de ε¦Para el censo de <b>2020</b> la Oficina fijó su presupuesto de pérdida de privacidad en ε = <b>19.61</b>. En general, ¿qué ocurre cuando se sube ε (se hace mayor)?¦Un ε mayor permite menos ruido, así que los recuentos son más exactos pero cada persona está menos protegida; ε = 0 significaría privacidad perfecta pero datos inútiles. Elegir ε es una decisión pública sobre este equilibrio, para que tanto los usuarios de datos como los expertos en privacidad puedan revisarla.
`);
LABELS('es', `
age group¦grupo de edad
people¦personas
Mill Lane: people by age¦Mill Lane: personas por edad
published for this house¦publicado para esta casa
youngest age¦edad del más joven
median age¦mediana de edad
mean age¦media de edad
record re-identified¦registro reidentificado
still private¦aún privado
noise dial¦dial de ruido
published count¦recuento publicado
error of the count¦error del recuento
person tables¦tablas de personas
housing tables¦tablas de viviendas
privacy-loss budget ε¦presupuesto de pérdida de privacidad ε
village¦aldea
city¦ciudad
Oldest resident (years)¦Residente mayor (años)
People re-identified¦Personas reidentificadas
Highest published count¦Recuento publicado máximo
Brookend error (%)¦Error en Brookend (%)
ε for person tables¦ε de tablas de personas
No: the table shows no names¦No: la tabla no muestra nombres
Yes: only one person fits that cell¦Sí: solo una persona encaja en esa celda
No: one person is too few to matter¦No: una persona es muy poco para importar
Only if the table is printed twice¦Solo si la tabla se imprime dos veces
Small places are counted less carefully¦Los lugares pequeños se cuentan con menos cuidado
Noise is never added to small places¦Nunca se añade ruido a los lugares pequeños
In a tiny count each person stands out¦En un recuento diminuto cada persona destaca
Small places have fewer age groups¦Los lugares pequeños tienen menos grupos de edad
More accuracy, less privacy¦Más exactitud, menos privacidad
More privacy, less accuracy¦Más privacidad, menos exactitud
More privacy and more accuracy¦Más privacidad y más exactitud
No change to privacy or accuracy¦Sin cambios en privacidad ni exactitud
`);
