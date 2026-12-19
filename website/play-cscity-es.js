/* Real-world game cscity (H158, Career Case File: City Hall): play-screen text in Spanish. Fictional city, neutral units. */
PLAY('es', `
@cscity
h¦Un porcentaje de un total es total × porcentaje ÷ 100, y una subida de r % multiplica por (1 + r ÷ 100). En una cola, personas esperando = llegadas por hora × horas que espera cada persona, y las ventanillas juntas deben atender a más personas por hora de las que llegan. Para comparar proyectos, divide cada beneficio entre su costo.
1¦Expediente: el presupuesto¦<b>Expediente:</b> eres el nuevo <b>administrador municipal</b> de la ciudad ficticia de Larkhaven. El concejo ha aprobado un presupuesto anual de <b>50</b> millones de unidades, y el <b>40 %</b> va a las escuelas. ¿Cuántos millones de unidades reciben las escuelas?¦escuelas = 40 % de 50 = 0.40 × 50 = 20 millones de unidades. Las otras partes (25 %, 20 % y 15 %) se reparten los 30 millones de unidades restantes.
2¦Por habitante¦Larkhaven tiene <b>250 000</b> habitantes. Si todo el presupuesto de <b>50</b> millones de unidades se reparte por igual, ¿cuántas unidades corresponden a cada habitante?¦por habitante = 50 000 000 ÷ 250 000 = 200 unidades. Las cifras por habitante permiten que un pueblo pequeño y una gran ciudad comparen su gasto de forma justa.
3¦Los impuestos del próximo año¦El año pasado la ciudad recaudó <b>30</b> millones de unidades en impuestos. Este año se espera que la recaudación suba un <b>3 %</b>. ¿Cuántos millones de unidades recaudará la ciudad?¦nuevo = 30 × (1 + 0.03) = 30 × 1.03 = 30.9 millones de unidades. La subida en sí es 30 × 0.03 = 0.9 millones de unidades.
4¦La cola de la oficina de permisos¦A la oficina de permisos llegan <b>30</b> personas por hora, y cada persona pasa en promedio <b>0.5</b> hora en la cola. Usando la ley de Little, ¿cuántas personas hay en la cola en promedio?¦Ley de Little: L = λ × W = 30 por hora × 0.5 hora = 15 personas. Reducir la espera a la mitad reduciría la cola a 7.5 personas en promedio.
5¦Abre suficientes ventanillas¦En la hora de más trabajo llegan <b>30</b> personas por hora, y cada ventanilla abierta atiende a <b>10</b> personas por hora. ¿Cuál es el menor número de ventanillas que permite que la cola se acorte en lugar de crecer sin fin?¦3 ventanillas atienden a 3 × 10 = 30 personas por hora, exactamente las que llegan, así que la cola nunca se acorta y cada grupo de llegadas se queda para siempre. 4 ventanillas atienden a 4 × 10 = 40 por hora, más de 30, así que la cola puede ir bajando.
6¦Aulas para el próximo año¦Este año <b>1200</b> niños empezaron la escuela. Se espera que el grupo del próximo año sea un <b>5 %</b> mayor. Con <b>30</b> niños por clase, ¿cuántas clases necesitará el nuevo grupo?¦niños = 1200 × 1.05 = 1260; clases = 1260 ÷ 30 = 42. La división es exacta; si sobrara un resto habría que redondear hacia arriba, porque nadie puede quedarse sin clase.
7¦¿Ruta de autobús o parque?¦La ciudad solo puede financiar un proyecto nuevo este año. Una nueva ruta de autobús cuesta <b>2</b> millones de unidades y aporta beneficios por <b>3</b> millones de unidades (tiempo ahorrado, menos viajes en coche). Un nuevo parque cuesta <b>1</b> millón de unidades y aporta beneficios por <b>1.2</b> millones de unidades. Usando la razón beneficio–costo, ¿cuál debería elegir la ciudad?¦ruta de autobús: 3 ÷ 2 = 1.5; parque: 1.2 ÷ 1 = 1.2. Cada unidad gastada en la ruta de autobús devuelve más, y su beneficio neto es 3 − 2 = 1 millón de unidades frente a 1.2 − 1 = 0.2 millones de unidades. El parque sigue valiendo la pena, y los vecinos que valoran las zonas verdes o viven lejos de la ruta pueden defenderlo, así que podría financiarse en un año posterior.
8¦La lección: datos abiertos¦El ayuntamiento publica ahora en internet su presupuesto, los tiempos de espera de la oficina de permisos y las puntuaciones de sus proyectos como <b>datos abiertos</b> que cualquiera puede descargar. ¿Cuál es la razón principal?¦Los datos abiertos permiten que vecinos, periodistas e investigadores comprueben cómo se gasta el dinero y cómo funcionan los servicios, detecten errores y propongan mejores planes. No sustituyen al presupuesto ni al personal; hacen que su trabajo sea más fácil de confiar y de mejorar.
`);
LABELS('es', `
schools¦escuelas
roads and buses¦calles y autobuses
public safety¦seguridad pública
parks¦parques
1 coin = 1 million units¦1 moneda = 1 millón de unidades
units per resident¦unidades por habitante
last year¦año pasado
this year¦este año
1 class = 30 children¦1 clase = 30 niños
bus route¦ruta de autobús
new park¦parque nuevo
open data¦datos abiertos
Schools budget (million units)¦Presupuesto escolar (millones de unidades)
Units per resident¦Unidades por habitante
Tax revenue (million units)¦Recaudación (millones de unidades)
People in line¦Personas en la cola
Open counters¦Ventanillas abiertas
Classes needed¦Clases necesarias
The park, because it costs less¦El parque, porque cuesta menos
The bus route: more benefit per unit spent¦La ruta de autobús: más beneficio por unidad
The park: its benefit is greater than its cost¦El parque: su beneficio supera su costo
Neither: benefits are not real money¦Ninguno: los beneficios no son dinero real
So the city no longer needs a budget¦Para que la ciudad no necesite presupuesto
So residents can check the decisions¦Para que los vecinos revisen las decisiones
So staff can stop answering questions¦Para que el personal no responda preguntas
So every project gets the same money¦Para que todo proyecto reciba lo mismo
`);
