/* Middle-school game hsphase (H87, changes of state): play-screen text in Spanish. */
PLAY('es', `
@hsphase
h¦Pregunta en qué estado empieza la sustancia y en cuál termina, y busca esa flecha en el triángulo. Los cambios que separan las partículas necesitan calor; los que las juntan necesitan enfriamiento.
1¦Rocío en la hierba¦En una mañana clara y tranquila la hierba está cubierta de <b>gotitas de agua</b>, aunque no ha llovido. El vapor de agua del aire tocó la hierba fría durante la noche. ¿Qué cambio de estado formó las gotas?¦El vapor de agua (un gas) se enfrió sobre la hierba fría y se convirtió en gotas líquidas: gas → líquido es condensación. Necesita enfriamiento: el vapor cede su calor a la hierba.
2¦Niebla de hielo seco¦Un bloque de <b>hielo seco</b> (dióxido de carbono sólido) está sobre una bandeja. Se encoge poco a poco y suelta una niebla blanca y fría, pero <b>nunca deja un charco</b>. ¿Qué cambio le ocurre al hielo seco? (Solo los adultos manipulan el hielo seco: está tan frío que quema la piel.)¦El hielo seco pasa directamente de sólido a gas a unos −78 °C, sin líquido en medio: eso es sublimación, y toma calor del aire. La niebla blanca son gotitas de agua: el gas frío hace que el vapor de agua del aire se condense.
3¦Escarcha en la ventana¦En una noche helada, crece <b>escarcha</b> en una ventana: el vapor de agua del aire se convierte directamente en cristales de hielo sin pasar a líquido. ¿Qué flecha del triángulo de fases es esta?¦El vapor es un gas y la escarcha es un sólido, sin paso líquido: gas → sólido es deposición, lo contrario de la sublimación. Necesita enfriamiento: el vidrio está por debajo de 0 °C.
4¦¿Entra o sale calor?¦Mira las cuatro escenas. ¿Qué cambio necesita que el agua <b>absorba calor</b> (se caliente) en lugar de cederlo?¦Un charco que se seca es evaporación (líquido → gas): las partículas necesitan energía para escapar, así que necesita calor, del aire, del suelo o del Sol. La congelación, la condensación (rocío) y la deposición (escarcha) ocurren cuando el agua cede calor: necesitan enfriamiento.
5¦Calentar el hielo¦Hielo de un congelador a <b>−20 °C</b> se calienta de forma constante. Su temperatura sube <b>4 °C cada minuto</b> hasta llegar al punto de fusión del hielo, <b>0 °C</b>. ¿Después de cuántos minutos empieza a derretirse el hielo?¦El hielo debe calentarse de −20 °C a 0 °C, una subida de 20 °C. A 4 °C por minuto eso tarda 20 ÷ 4 = 5 minutos; después la curva de calentamiento se queda plana mientras el hielo se derrite.
6¦Hasta hervir¦Todo el hielo se ha derretido y el agua está a <b>0 °C</b>. El calentador ahora la calienta <b>5 °C cada minuto</b>. Al nivel del mar, ¿después de cuántos minutos más empieza el agua a <b>hervir</b>?¦Al nivel del mar el agua hierve a 100 °C. Debe subir de 0 °C a 100 °C, una subida de 100 °C, y 100 ÷ 5 = 20 minutos. Después la temperatura se queda en 100 °C mientras el agua hierve.
7¦La parte plana¦Se derrite hielo en un vaso de precipitados con agua sobre una placa caliente, y el calentador sigue <b>encendido</b> todo el tiempo. Mientras quede algo de hielo en el agua, ¿qué muestra el termómetro del agua?¦Durante un cambio de estado la energía se usa para sacar las partículas de su patrón fijo, no para que se muevan más rápido, así que la temperatura se queda en 0 °C hasta que se derrite todo el hielo. Esa es la parte plana de la curva de calentamiento.
8¦Detective de partículas¦Las cajas <b>P</b>, <b>Q</b> y <b>R</b> muestran las partículas de la misma sustancia como sólido, líquido y gas. Fíjate en lo cerca que están las partículas y en cómo se mueven. ¿Qué línea nombra bien los estados?¦R es el sólido: sus partículas se tocan en un patrón fijo y solo vibran. P es el líquido: sus partículas se tocan pero se deslizan unas sobre otras. Q es el gas: sus partículas están muy separadas y vuelan rápido en todas direcciones.
`);
LABELS('es', `
time (min)¦tiempo (min)
solid¦sólido
liquid¦líquido
gas¦gas
melting¦fusión
boiling¦ebullición
time¦tiempo
temperature¦temperatura
Evaporation¦Evaporación
Condensation¦Condensación
Deposition¦Deposición
Melting¦Fusión
Sublimation¦Sublimación
Liquid → solid: freezing¦Líquido → sólido: congelación
Gas → liquid: condensation¦Gas → líquido: condensación
Solid → gas: sublimation¦Sólido → gas: sublimación
Gas → solid: deposition¦Gas → sólido: deposición
A puddle drying up¦Un charco que se seca
A pond freezing over¦Un estanque que se congela
Dew forming on grass¦Rocío que se forma en la hierba
Frost forming on a window¦Escarcha que se forma en una ventana
The temperature rises steadily¦La temperatura sube sin parar
The temperature stays at 0 °C¦La temperatura se queda en 0 °C
The temperature falls below 0 °C¦La temperatura baja de 0 °C
It rises, then falls¦Sube y luego baja
P solid, Q gas, R liquid¦P sólido, Q gas, R líquido
P gas, Q liquid, R solid¦P gas, Q líquido, R sólido
P liquid, Q gas, R solid¦P líquido, Q gas, R sólido
P liquid, Q solid, R gas¦P líquido, Q sólido, R gas
`);
