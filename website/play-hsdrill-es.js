/* Real-world game hsdrill (H114, hand drill teardown): play-screen text in Spanish. */
PLAY('es', `
@hsdrill
h¦Una caja de engranajes divide la velocidad entre su relación y multiplica el par por ella (luego resta las pérdidas). Pasa las rpm a rad/s con ω = 2π × rpm ÷ 60, y los milímetros a metros antes de usar v = πdN.
1¦Reducir la velocidad¦El motor de un taladro de mano gira a <b>30 000 rpm</b>. Una caja de engranajes <b>10 : 1</b> mueve el husillo y el portabrocas. Ajusta la velocidad del husillo en rpm.¦Una caja 10 : 1 da una vuelta de salida por cada 10 vueltas del motor, así que N = 30 000 ÷ 10 = 3000 rpm. En este taladro lo hace en dos pasos: 10 → 25 dientes (2.5 : 1) y luego 10 → 40 dientes (4 : 1), y 2.5 × 4 = 10.
2¦Más par¦El motor entrega un par de <b>0.15 N·m</b> a la caja <b>10 : 1</b>, y los engranajes tienen un rendimiento del <b>90 %</b>. Ajusta el par en el husillo en N·m.¦Una caja ideal multiplica el par por su relación: 0.15 × 10 = 1.5 N·m. El rozamiento se lleva el 10 %, así que τ = 1.5 × 0.9 = 1.35 N·m. La velocidad baja 10 veces mientras el par sube casi 10 veces.
3¦Potencia en el husillo¦Al taladrar, el husillo da un par de <b>1.35 N·m</b> a <b>3000 rpm</b>. Halla la potencia en el husillo, <b>P = τω</b>, en vatios (π ≈ 3.14), redondeada al vatio.¦ω = 2π × 3000 ÷ 60 = 2 × 3.14 × 50 = 314 rad/s, así que P = τω = 1.35 × 314 ≈ 424 W. Es alrededor del 71 % de los 600 W que el taladro toma del enchufe; el resto se convierte en calor.
4¦Velocidad de corte¦Una broca de <b>8 mm</b> gira a <b>3000 rpm</b>. ¿A qué velocidad se mueve su filo exterior, <b>v = πdN</b>, en metros por minuto (π ≈ 3.14), redondeada a un número entero?¦Pasa 8 mm a 0.008 m. v = πdN = 3.14 × 0.008 × 3000 ≈ 75.4 m por minuto, es decir, unos 75 m/min (1.26 m/s). El centro de la broca casi no se mueve; por eso corta el borde.
5¦Escobillas de carbón¦Dos pequeñas <b>escobillas de carbón</b> se aprietan con muelles contra el <b>colector</b> al final del inducido. ¿Qué hacen?¦El inducido gira, así que sus bobinas no pueden unirse a cables fijos. Las escobillas se deslizan sobre el colector y llevan la corriente a las bobinas, y el colector invierte la corriente cada media vuelta. El carbón conduce, es resbaladizo y se desgasta despacio, por eso cambiar las escobillas gastadas es un mantenimiento normal.
6¦El ventilador¦El <b>ventilador</b> va en el propio eje del inducido, no en un motor aparte. ¿Por qué ponerlo ahí?¦Alrededor del 30 % de la potencia de entrada se convierte en calor en los bobinados, las escobillas y los rodamientos. Un ventilador en el mismo eje gira siempre que gira el motor y hace pasar aire por las rejillas sobre las bobinas, sin otro motor ni interruptor. Si el taladro se atasca, el ventilador también se frena, así que un taladro atascado se calienta muy rápido.
7¦Corriente del enchufe¦La placa de características dice <b>600 W</b> y <b>230 V</b>. Ajusta la corriente que el taladro toma del enchufe a plena potencia, <b>I = P ÷ V</b>, con un decimal.¦I = P ÷ V = 600 ÷ 230 ≈ 2.6 A. Un enchufe normal y un cable fino llevan esta corriente sin problema.
8¦El gatillo¦Aprietas el <b>gatillo</b> del taladro un poco y luego hasta el fondo. ¿Qué controla el gatillo?¦El gatillo es un interruptor de velocidad variable: cuanto más aprietas, un circuito electrónico deja pasar al motor una parte mayor de cada ciclo de la red, así que el motor (y el portabrocas) gira más rápido. La relación de engranajes la fijan los dientes, y el sentido de giro lo elige el selector aparte de avance/retroceso.
`);
LABELS('es', `
spindle speed (rpm)¦velocidad del husillo (rpm)
spindle torque (N·m)¦par en el husillo (N·m)
spindle power (W)¦potencia en el husillo (W)
cutting speed (m/min)¦velocidad de corte (m/min)
current (A)¦corriente (A)
They sweep dust out of the motor¦Barren el polvo fuera del motor
Carry current into the spinning armature¦Llevan corriente al inducido que gira
Make the magnetic field of the stator¦Crean el campo magnético del estátor
Hold the armature centred, like bearings¦Centran el inducido, como rodamientos
To blow the dust out of the hole¦Para soplar el polvo fuera del agujero
To push the drill forward into the wall¦Para empujar el taladro hacia la pared
To cool the chuck and the drill bit¦Para enfriar el portabrocas y la broca
It turns with the motor, cooling it as it runs¦Gira con el motor y lo enfría mientras funciona
The gear ratio of the gearbox¦La relación de la caja de engranajes
The direction the chuck turns¦El sentido de giro del portabrocas
The motor speed: press further, faster¦La velocidad del motor: más presión, más rápido
The largest bit the chuck can hold¦La broca más grande que admite el portabrocas
chuck¦portabrocas
gearbox¦caja de engranajes
armature¦inducido
spindle¦husillo
bit¦broca
carbon brushes¦escobillas de carbón
commutator¦colector
cooling fan¦ventilador
stator¦estátor
bearings¦rodamientos
trigger¦gatillo
`);
