/* Real-world game hssewage (H137, the sewage treatment plant): play-screen text in Spanish. */
PLAY('es', `
@hssewage
h¦1 m³ = 1000 L, y un día tiene 24 h, así que divide un caudal diario entre 24 para obtener el caudal por hora. La eliminación compara lo que se quitó con lo que entró. Un porcentaje de un caudal es esa fracción de él.
1¦Caudal diario¦Un pueblo de <b>20 000 personas</b> usa unos <b>150 L</b> de agua por persona cada día, y casi toda se va por el desagüe. Ajusta el caudal de aguas residuales que llega a la planta cada día en m³ (1 m³ = 1000 L).¦Caudal = 20 000 × 150 = 3 000 000 L al día, y 3 000 000 ÷ 1000 = 3000 m³/día: más que una piscina olímpica cada día.
2¦La reja de barras¦Las aguas residuales pasan primero por las <b>rejas</b>: filas de barras de acero con un rastrillo que levanta todo lo que atrapan y lo echa en un contenedor. ¿Qué retira esta primera etapa?¦Las barras atrapan trapos, plásticos y otros objetos grandes que bloquearían bombas y tuberías, y un canal lento justo después deja que la arena y la gravilla se hundan. Los gérmenes y las sustancias disueltas son demasiado pequeños para cualquier reja: se tratan en etapas posteriores.
3¦Tanque de sedimentación¦El caudal de <b>3000 m³/día</b> pasa por un <b>tanque de sedimentación primaria</b>. El agua debe permanecer en él <b>2 h</b> para que los sólidos pesados tengan tiempo de hundirse. Ajusta el volumen del tanque en m³.¦Caudal por hora = 3000 ÷ 24 = 125 m³/h. Volumen = 125 × 2 = 250 m³: el agua avanza de un extremo al otro en 2 h, tan despacio que los sólidos se depositan como lodo.
4¦Burbujas de aire¦En el <b>tanque de aireación</b> un soplante empuja aire hasta unos difusores en el fondo, así que el agua está llena de burbujas finas durante unas <b>6 h</b>. ¿Por qué se le inyecta aire?¦El tanque contiene enormes cantidades de bacterias que se alimentan de la materia orgánica disuelta (la DBO) y la convierten en dióxido de carbono, agua y más bacterias. Como nosotros, necesitan oxígeno para hacerlo, por eso los soplantes funcionan día y noche; gastan más electricidad que cualquier otra cosa de la planta.
5¦Eliminación de DBO¦Las aguas residuales que entran al <b>tanque de aireación</b> tienen una <b>DBO de 250 mg/L</b>. Después de que las bacterias se han alimentado y el <b>clarificador</b> las ha sedimentado, la DBO es solo <b>20 mg/L</b>. Ajusta la parte de la DBO eliminada, en %.¦Eliminación = (250 − 20) ÷ 250 × 100 % = 230 ÷ 250 × 100 % = 92 %. Muchos países exigen que el agua tratada tenga una DBO por debajo de unos 25 mg/L antes de poder entrar en un río.
6¦Biogás del lodo¦El lodo de los tanques de sedimentación se bombea a un <b>digestor</b> cerrado sin aire dentro, mantenido a unos <b>35 °C</b> durante unos <b>20 días</b>. Un gas se acumula arriba y mueve un generador. ¿Cómo se produce este biogás?¦Sin oxígeno, otros tipos de bacterias descomponen la materia orgánica paso a paso y desprenden biogás, alrededor de 60 % de metano y 40 % de dióxido de carbono. Quemarlo en un motor de gas produce electricidad y el calor que mantiene caliente el digestor, y el lodo que queda ocupa menos y ya no huele.
7¦El último paso¦El agua que sale del <b>clarificador final</b> se ve clara y casi toda su DBO ha desaparecido, pero aún puede llevar algunos gérmenes. ¿Cuál es el último paso antes de que fluya al río?¦Es la desinfección: las lámparas UV del canal dañan el ADN de bacterias y virus para que no puedan multiplicarse, o una pequeña dosis de cloro los mata. Los nutrientes se mantienen fuera de los ríos a propósito, porque hacen que las algas crezcan sin control.
8¦Reutilización del agua¦La planta limpia <b>3000 m³</b> de agua al día. Tras la desinfección, el <b>70 %</b> se reutiliza para regar parques y enfriar fábricas, y el resto vuelve al río. Ajusta el agua reutilizada cada día en m³.¦Reutilizada = 70 % × 3000 = 0.7 × 3000 = 2100 m³/día, y los otros 3000 − 2100 = 900 m³ vuelven al río. Cada metro cúbico reutilizado ahorra un metro cúbico de agua potable.
`);
LABELS('es', `
daily sewage flow (m³/day)¦caudal diario de aguas residuales (m³/día)
settling tank volume (m³)¦volumen del tanque de sedimentación (m³)
BOD removed (%)¦DBO eliminada (%)
water reused (m³/day)¦agua reutilizada (m³/día)
BOD¦DBO
treatment plant¦depuradora
sewer¦alcantarilla
from the sewer¦desde la alcantarilla
bar screen¦reja de barras
primary settling tank¦tanque de sedimentación primaria
sludge¦lodo
blower¦soplante
air¦aire
aeration tank¦tanque de aireación
clarifier¦clarificador
digester¦digestor
gas¦gas
generator¦generador
UV disinfection¦desinfección UV
park¦parque
factory¦fábrica
river¦río
reused¦reutilizada
Dissolved salts from the water¦Las sales disueltas en el agua
Bacteria and viruses (germs)¦Bacterias y virus (gérmenes)
Rags, plastics, sand and grit¦Trapos, plásticos, arena y gravilla
Dissolved food waste (the BOD)¦Restos de comida disueltos (la DBO)
To cool the water before it leaves¦Para enfriar el agua antes de que salga
Bacteria need oxygen to eat the waste¦Las bacterias necesitan oxígeno para comer
Bubbles carry the dirt up as foam¦Las burbujas suben la suciedad como espuma
Air pushes the water through the tank¦El aire empuja el agua a lo largo del tanque
The heat boils its water into steam¦El calor hierve su agua y la vuelve vapor
It reacts with air and gives oxygen¦Reacciona con el aire y desprende oxígeno
Chlorine splits it into hydrogen¦El cloro lo descompone en hidrógeno
Bacteria without air make methane¦Bacterias sin aire producen metano
Killing germs with UV light or chlorine¦Matar gérmenes con luz UV o con cloro
Another bar screen for large rubbish¦Otra reja para la basura grande
Adding nutrients to feed river plants¦Añadir nutrientes para las plantas del río
Heating it so it mixes with the river¦Calentarla para que se mezcle con el río
`);
