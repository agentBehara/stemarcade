/* Real-world game cscoldchain (H149, Career Case File: vaccine cold chain): play-screen text in Spanish. No company named; no medical advice. */
PLAY('es', `
@cscoldchain
h¦Primero convierte el ± en un intervalo. En los calendarios cuenta solo las reposiciones que caen dentro del plan; divide las existencias entre los días para obtener un ritmo diario; y redondea hacia arriba cuando una carga incompleta aún necesita su propio camión.
1¦Expediente: el registro del congelador¦<b>Expediente:</b> una vacuna nueva debe guardarse a <b>−70 °C ± 10 °C</b>. Eres el <b>responsable de logística sanitaria</b> del estado y revisas el registro de datos de un congelador antes de que salgan las dosis. El registro marca <b>−68</b>, <b>−72</b>, <b>−75</b>, <b>−58</b> y <b>−70 °C</b>. ¿Qué lectura está fuera del intervalo permitido?¦−70 ± 10 significa desde −70 − 10 = −80 °C hasta −70 + 10 = −60 °C. −68, −72, −75 y −70 están entre −80 y −60, pero −58 es 2 grados más caliente que −60, así que esa lectura está fuera del intervalo y hay que revisarla.
2¦El contenedor como congelador¦Las dosis viajan en un <b>contenedor</b> aislado con hielo seco, que mantiene la temperatura <b>10 días</b> sin abrirse. Cuando una clínica empieza a abrirlo, hay que reponer el hielo seco cada <b>5 días</b>, y el contenedor puede usarse durante <b>6</b> de esos tramos de 5 días. ¿Cuántos días puede servir de congelador de la clínica?¦almacenamiento = 6 × 5 = 30 días, el triple de los 10 días que aguanta sin abrirse. Una clínica sin congelador de ultrafrío puede guardar dosis así, siempre que reponga el hielo seco a tiempo.
3¦El calendario de reposición¦Una clínica quiere guardar dosis en un contenedor durante <b>23 días</b>. Se llena el día <b>0</b> y después hay que reponer el hielo cada <b>5 días</b>. ¿Cuántas reposiciones caen dentro del plan de 23 días?¦Las reposiciones caen los días 5, 10, 15 y 20, o sea 4. La siguiente sería el día 25, después de que el plan termine el día 23. Comprobación: 23 ÷ 5 = 4.6, y solo cuentan los tramos completos de 5 días, así que 4.
4¦Bandeja descongelada¦Una bandeja tiene <b>1170</b> dosis. Una vez que pasa a un frigorífico normal a <b>2–8 °C</b>, todas las dosis deben usarse en <b>5 días</b>. Si la clínica usa el mismo número cada día, ¿cuántas dosis al día debe poner?¦dosis al día = 1170 ÷ 5 = 234. Comprobación: 234 × 5 = 1170. Poner menos de 234 al día dejaría dosis que superan su límite de 5 días.
5¦Viales al día¦La clínica pone <b>234</b> dosis al día y cada vial tiene <b>6</b> dosis. ¿Cuántos viales hay que sacar cada día?¦viales = 234 ÷ 6 = 39. Comprobación: 39 × 6 = 234. Así, la bandeja tiene 39 × 5 = 195 viales, que es 1170 ÷ 6.
6¦Camiones para las clínicas¦La semana que viene <b>50</b> clínicas necesitan <b>1</b> contenedor cada una, y un camión refrigerado lleva <b>8</b> contenedores. ¿Cuántos camiones hacen falta?¦50 ÷ 8 = 6.25. Seis camiones llevan solo 6 × 8 = 48 contenedores, así que quedarían 2 sin enviar: redondea a 7 camiones. El séptimo camión lleva solo 2 contenedores.
7¦Decisión: quién recibe las primeras dosis¦Los primeros envíos necesitan almacenamiento de <b>ultrafrío</b>, y solo unos pocos hospitales tienen congeladores de ultrafrío. Las clínicas rurales tienen frigoríficos normales. ¿Adónde deben ir las primeras dosis de ultrafrío?¦Los centros con congeladores de ultrafrío pueden guardar las dosis con seguridad, así que no se pierde ninguna mientras arranca el plan. La equidad también importa: la gente rural no debería esperar más que nadie, así que los centros pueden reenviar contenedores a clínicas cercanas, y las vacunas más fáciles de guardar pueden ir a lugares sin congeladores. Retener todas las dosis haría perder tiempo, y enviarlas donde no se pueden guardar haría perder dosis.
8¦La lección: qué cambió¦Más tarde llegaron vacunas que se conservan semanas en un <b>frigorífico normal</b> (<b>2–8 °C</b>), y se suavizaron las normas de almacenamiento. ¿Por qué cambió esto el plan de reparto?¦Casi todas las clínicas y farmacias ya tienen un frigorífico normal, así que las dosis podían enviarse directamente a centros pequeños y rurales sin congeladores de ultrafrío ni hielo seco. Seguían necesitando una cadena de frío, solo que más fácil, y los congeladores de ultrafrío siguieron usándose donde hacían falta.
`);
LABELS('es', `
days of shipper storage¦días de almacenamiento en el contenedor
re-icings in the plan¦reposiciones dentro del plan
doses to use per day¦dosis a usar por día
vials taken out per day¦viales sacados por día
trucks needed¦camiones necesarios
−68 °C¦−68 °C
−72 °C¦−72 °C
−75 °C¦−75 °C
−58 °C¦−58 °C
Hubs with ultra-cold freezers first¦Primero, centros con ultracongeladores
An equal share to every clinic now¦Ya, una parte igual a cada clínica
Only the biggest cities, all season¦Solo las mayores ciudades, toda la campaña
Nowhere until all sites have freezers¦A ningún sitio hasta que todos tengan congelador
They no longer needed any cold storage¦Ya no necesitaban ningún frío
They made dry-ice shippers last longer¦Hacían durar más los contenedores de hielo seco
Small clinics could keep them in fridges¦Las clínicas pequeñas podían tenerlas en frigoríficos
Ultra-cold freezers were no longer allowed¦Los ultracongeladores dejaron de estar permitidos
freezer log¦registro del congelador
storage days¦días de almacenamiento
unopened¦sin abrir
plan ends¦fin del plan
ice top-ups¦reposiciones de hielo
tray¦bandeja
fridge¦frigorífico
day of use¦día de uso
doses a day¦dosis al día
depot¦almacén
hub¦centro principal
clinic¦clínica
ultra-cold¦ultrafrío
`);
