/* Real-world game hsrefinery (H124, the crude oil refinery): play-screen text in Spanish. Unreviewed translations. */
PLAY('es', `
@hsrefinery
h¦Abajo en la columna significa caliente y cadenas largas; arriba, frío y cadenas cortas. Masa que entra = masa que sale. Un porcentaje es parte ÷ total × 100.
1¦¿Qué bandeja?¦El vapor de crudo caliente sube por la columna y se enfría. Una fracción con un intervalo de ebullición de unos <b>250–350 °C</b> se condensa en su bandeja y sale por una tubería. ¿Qué fracción es?¦Cada fracción se condensa donde la temperatura de la columna está dentro de su intervalo de ebullición. 250–350 °C es el intervalo del diésel: justo por debajo está el queroseno (150–250 °C) y justo por encima el fueloil (350–450 °C).
2¦Gradiente de temperatura¦La columna está a <b>400 °C</b> abajo y a <b>25 °C</b> arriba, y mide <b>30 m</b> de alto. Supón que la temperatura baja de forma uniforme con la altura. Ajusta el gradiente de temperatura en °C por metro.¦La temperatura baja 400 − 25 = 375 °C en 30 m, así que el gradiente es 375 ÷ 30 = 12.5 °C por metro.
3¦El nivel de 150 °C¦La temperatura baja <b>12.5 °C por metro</b> desde <b>400 °C</b> abajo. ¿A qué altura está la columna a <b>150 °C</b>? Ajusta la altura en metros.¦Desde abajo la temperatura debe bajar 400 − 150 = 250 °C. A 12.5 °C por metro eso requiere 250 ÷ 12.5 = 20 m, así que el nivel de 150 °C está 20 m arriba.
4¦Cadenas más largas¦Las fracciones que salen más abajo en la columna tienen <b>cadenas de carbono más largas</b>. ¿Cómo cambia el punto de ebullición con una cadena más larga, y por qué?¦Una cadena más larga tiene más superficie en contacto con sus vecinas, así que las fuerzas entre moléculas son más fuertes y hace falta más energía para separarlas en gas. Al hervir no se rompen los enlaces covalentes dentro de una molécula.
5¦Balance de masa¦Un lote de <b>100 t</b> de crudo da <b>5 t</b> de gases, <b>20 t</b> de gasolina y nafta, <b>10 t</b> de queroseno, <b>25 t</b> de diésel y <b>30 t</b> de fueloil. El resto es residuo. Ajusta la masa de residuo en toneladas.¦La masa se conserva: 5 + 20 + 10 + 25 + 30 = 90 t salen como las otras fracciones, así que el residuo es 100 − 90 = 10 t.
6¦Rendimiento de diésel¦Una refinería destila <b>2000 t</b> de crudo al día y obtiene <b>460 t</b> de diésel. Ajusta el porcentaje del crudo que se convierte en diésel.¦Rendimiento porcentual = masa de diésel ÷ masa de crudo × 100 = 460 ÷ 2000 × 100 = 0.23 × 100 = 23 %.
7¦El residuo¦El residuo (betún) solo herviría por encima de unos <b>450 °C</b>. ¿Por qué no se calienta simplemente hasta que hierva, como las otras fracciones?¦Por encima de unos 450 °C sus moléculas largas empiezan a romperse (craquearse) y carbonizarse antes de hervir. Por eso el residuo se saca por abajo, o se hierve a menor temperatura a presión reducida (destilación al vacío), y se usa para betún y aceites pesados.
8¦Craqueo¦El crudo contiene más aceite pesado del que se necesita y poca gasolina. Por eso las refinerías envían fracciones pesadas a un <b>craqueador</b>, donde se calientan sobre un <b>catalizador</b>. ¿Qué hace el craqueo?¦El craqueo rompe moléculas de cadena larga en otras más cortas, por ejemplo C₁₀H₂₂ → C₈H₁₈ + C₂H₄: el octano va a la gasolina y el eteno se usa para fabricar plásticos. Los átomos cuadran: 10 = 8 + 2 de carbono y 22 = 18 + 4 de hidrógeno.
`);
LABELS('es', `
gases¦gases
petrol¦gasolina
naphtha¦nafta
kerosene¦queroseno
diesel¦diésel
fuel oil¦fueloil
residue¦residuo
crude oil¦crudo
heavy oil¦aceite pesado
cracker¦craqueador
catalyst¦catalizador
gradient (°C per m)¦gradiente (°C por m)
height (m)¦altura (m)
residue (t)¦residuo (t)
diesel (%)¦diésel (%)
Petrol¦Gasolina
Kerosene¦Queroseno
Diesel¦Diésel
Fuel oil¦Fueloil
Lower: big molecules soak up more of the heat¦Menor: las moléculas grandes absorben más calor
Higher: more covalent bonds inside must break¦Mayor: hay que romper más enlaces covalentes internos
Lower: heavy molecules sink down to the base¦Menor: las moléculas pesadas se hunden hasta el fondo
Higher: stronger forces between molecules¦Mayor: fuerzas más fuertes entre moléculas
It never boils at any temperature¦No hierve a ninguna temperatura
Its vapour would freeze in the column¦Su vapor se congelaría en la columna
It would break down before it boils¦Se descompondría antes de hervir
It is not useful, so it is thrown away¦No sirve, así que se tira
Joins small molecules into long oils¦Une moléculas pequeñas en aceites largos
Breaks long chains into shorter ones¦Rompe cadenas largas en otras más cortas
Sorts the crude by boiling point again¦Vuelve a separar el crudo por punto de ebullición
Takes the water out of the heavy oil¦Quita el agua del aceite pesado
`);
