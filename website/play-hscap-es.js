/* High-school physics game hscap (H24, capacitors): play-screen text in Spanish. */
PLAY('es', `
@hscap
h¦Pasa μF a F y mm a m antes de usar las fórmulas. Pregúntate qué queda fijo: con la batería conectada V no cambia; desconectada, Q no cambia. Cuando dos condensadores comparten carga, usa primero la conservación de la carga y luego calcula las energías.
1¦Separación de placas¦Dos placas metálicas, cada una de área <b>0.1 m²</b>, están frente a frente en el aire (ε₀ = 8.85 × 10⁻¹² F/m). ¿Qué <b>separación d</b> da una capacidad de <b>1770 pF</b>?¦C = ε₀A ÷ d, así que d = ε₀A ÷ C = 8.85 × 10⁻¹² × 0.1 ÷ (1.77 × 10⁻⁹) = 5 × 10⁻⁴ m = 0.5 mm. Reducir la separación a la mitad, a 0.25 mm, duplicaría C hasta 3540 pF.
2¦Reparto en serie¦Un condensador de <b>6 μF</b> y otro de <b>3 μF</b> se conectan en <b>serie</b> a una batería de <b>9 V</b>. ¿Qué voltaje hay en el condensador de <b>3 μF</b>?¦En serie los dos condensadores tienen la misma carga: C = 6 × 3 ÷ (6 + 3) = 2 μF, así que Q = 2 × 9 = 18 μC y V = 18 ÷ 3 = 6 V en el de 3 μF (y 3 V en el de 6 μF). El condensador más pequeño recibe el voltaje mayor.
3¦Red mixta¦Un condensador de <b>3 μF</b> y otro de <b>9 μF</b> están en <b>paralelo</b>, y ese par está en <b>serie</b> con uno de <b>4 μF</b>. ¿Cuál es la capacidad total entre A y B?¦Los condensadores en paralelo se suman: 3 + 9 = 12 μF. Esos 12 μF en serie con 4 μF dan C = 12 × 4 ÷ (12 + 4) = 3 μF, menos que cualquiera de los dos de la pareja en serie.
4¦Mete un bloque¦Un condensador de <b>10 μF</b> se carga a <b>20 V</b> y luego se <b>desconecta</b> la batería. Se introduce un bloque de vidrio con <b>K = 5</b> que llena el hueco. ¿Qué ocurre?¦Con la batería desconectada la carga no puede salir, así que Q = 10 × 20 = 200 μC se mantiene. C sube a 5 × 10 = 50 μF, así que V = 200 ÷ 50 = 4 V. Si la batería siguiera conectada, V seguiría en 20 V y Q subiría a 1000 μC.
5¦Energía almacenada¦Un condensador de <b>50 μF</b> del controlador del motor de un dron guarda una carga de <b>2 mC</b>. ¿Cuánta <b>energía</b> almacena?¦U = Q² ÷ 2C = 0.002² ÷ (2 × 0.00005) = 0.04 J = 40 mJ. Comprobación: V = Q ÷ C = 40 V y ½CV² = ½ × 0.00005 × 40² = 0.04 J.
6¦Compartir carga¦Un condensador de <b>6 μF</b> cargado a <b>12 V</b> se une a un condensador <b>descargado de 3 μF</b>. La carga fluye hasta que ambos alcanzan un <b>voltaje común</b>. ¿Cuánta <b>energía se pierde</b>?¦La carga se conserva: Q = 6 × 12 = 72 μC, así que V = 72 ÷ (6 + 3) = 8 V. Energía antes = ½ × 6 × 12² = 432 μJ, después = ½ × 9 × 8² = 288 μJ, así que se pierden 144 μJ como calor en los cables.
`);
LABELS('es', `
gap d (mm)¦separación d (mm)
capacitance (μF)¦capacidad (μF)
energy (mJ)¦energía (mJ)
energy lost (μJ)¦energía perdida (μJ)
V stays 20 V, Q rises to 1000 μC¦V sigue en 20 V, Q sube a 1000 μC
Q stays 200 μC, V falls to 4 V¦Q sigue en 200 μC, V baja a 4 V
Q stays 200 μC, V rises to 100 V¦Q sigue en 200 μC, V sube a 100 V
Q and V both stay the same¦Q y V no cambian
glass slab¦bloque de vidrio
disconnected¦desconectada
stored energy¦energía almacenada
energy before¦energía antes
energy after¦energía después
energy lost¦energía perdida
`);
