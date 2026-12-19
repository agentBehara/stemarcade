/* Real-world game hssolarhome (H120, home solar and battery): play-screen text in Spanish. */
PLAY('es', `
@hssolarhome
h¦Los vatios miden potencia (qué tan rápido); los vatios-hora miden energía (cuánta). Potencia × horas = energía, y energía ÷ potencia = horas. Divide entre 1000 para pasar de W a kW y de Wh a kWh.
1¦Potencia del conjunto¦El tejado tiene <b>10 paneles</b>, cada uno de <b>400 W</b> a pleno sol. Ajusta la potencia de todo el conjunto, en kW.¦P = n × P₁ = 10 × 400 W = 4000 W, y 4000 ÷ 1000 = 4 kW.
2¦Energía en un día¦El conjunto de <b>4 kW</b> recibe unas <b>5 horas de sol pico</b> al día: la misma energía que 5 horas de pleno sol. Ajusta la energía que produce en un día, en kWh.¦E = P × t = 4 kW × 5 h = 20 kWh. El sol real sube y baja durante el día, pero el área bajo la curva es igual a la del rectángulo de 4 kW × 5 h.
3¦Energía de la batería¦La batería es de <b>48 V</b> y <b>200 Ah</b>. Ajusta la energía que almacena, en kWh.¦E = V × Ah = 48 × 200 = 9600 Wh, y 9600 ÷ 1000 = 9.6 kWh.
4¦Autonomía nocturna¦Tras la puesta de sol la batería tiene <b>9 kWh</b> utilizables, y la casa consume <b>1.5 kW</b> constantes. ¿Cuántas horas puede la batería abastecer la casa?¦t = E ÷ P = 9 kWh ÷ 1.5 kW = 6 h, así que desde las 6 de la tarde la batería dura hasta la medianoche.
5¦Pérdida del inversor¦Los paneles envían al inversor <b>20 kWh</b> de energía en corriente continua (DC) al día, y el inversor tiene un rendimiento del <b>95 %</b>. Ajusta la energía en corriente alterna (AC) que entrega a la casa, en kWh.¦E_AC = E_DC × η = 20 × 0.95 = 19 kWh. Los otros 20 − 19 = 1 kWh se convierten en calor dentro del inversor.
6¦Tamaño del inversor¦En el momento de más consumo funcionan <b>a la vez</b>: hervidor <b>2 kW</b>, lavadora <b>0.6 kW</b>, luces y TV <b>0.4 kW</b>, nevera <b>0.2 kW</b>. La potencia nominal en AC del inversor debe cubrirlos todos. ¿Qué potencia sirve?¦Suma las cargas que funcionan juntas: 2 + 0.6 + 0.4 + 0.2 = 3.2 kW. Un equipo de 3 kW quedaría sobrecargado y se apagaría, así que hace falta el tamaño siguiente, 5 kW. Una potencia en kW es la de un instante, no la energía (kWh) usada en un día.
7¦Para qué sirven los disyuntores¦El sistema tiene <b>disyuntores</b> e interruptores de aislamiento entre los paneles, el inversor, la batería, la red y los circuitos de la casa. ¿Para qué sirven?¦Un disyuntor abre el circuito por sí solo cuando la corriente es demasiado grande para el cable, así el cable no se recalienta; apagado a mano, corta la corriente a una parte para que un electricista con licencia trabaje en ella con seguridad. Los disyuntores no almacenan energía, no la producen ni cambian el voltaje.
8¦Elegir la fuente¦Un <b>inversor híbrido</b> puede usar los paneles, la batería y la red. En un día normal, ¿en qué orden suele abastecer la casa?¦La luz del sol no cuesta nada, así que la energía solar abastece primero la casa. El sobrante carga la batería, y cuando la batería está llena puede ir a la red donde se permita. Cuando la energía solar y la batería no alcanzan (de noche, o con una carga grande), la red cubre la diferencia, así que la casa nunca se queda a oscuras.
`);
LABELS('es', `
array power (kW)¦potencia del conjunto (kW)
energy per day (kWh)¦energía por día (kWh)
battery energy (kWh)¦energía de la batería (kWh)
runtime (h)¦autonomía (h)
AC energy (kWh)¦energía en AC (kWh)
2 kW: covers the biggest single appliance¦2 kW: cubre el aparato más grande
3 kW: close enough to the 3.2 kW total¦3 kW: bastante cerca del total de 3.2 kW
5 kW: more than the 3.2 kW at once¦5 kW: más que los 3.2 kW a la vez
10 kW: the energy the home uses in a day¦10 kW: lo que la casa gasta en un día
Switch off each part for safe servicing; trip on overload¦Apagar cada parte para repararla seguro; saltar por sobrecarga
Store spare solar energy so the home can use it at night¦Guardar la energía solar sobrante para usarla de noche
Raise the voltage of the panels so the grid accepts it¦Subir el voltaje de los paneles para que la red lo acepte
Make the panels turn more of the sunlight into power¦Hacer que los paneles conviertan más luz solar en energía
Grid first, then the battery, and the solar panels last¦Primero la red, luego la batería y los paneles al final
Battery first; solar power is only used to charge it¦Primero la batería; la energía solar solo sirve para cargarla
Solar only; the home goes dark whenever it falls short¦Solo solar; la casa se queda a oscuras si no alcanza
Solar first, surplus charges the battery, grid fills gaps¦Solar primero, el sobrante a la batería, la red cubre faltas
panels¦paneles
inverter¦inversor
battery¦batería
grid¦red
breakers¦disyuntores
heat¦calor
`);
