/* Real-world game hswindmon (H115, wind turbine health): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@hswindmon
h¦Eleva al cubo la velocidad del viento antes de multiplicar. Trabaja en m, m/s y W, y divide entre 1 000 000 para obtener MW. Para las rpm, divide ω entre 2π para obtener vueltas por segundo y multiplica por 60.
1¦Potencia del viento¦Las palas de una turbina barren un círculo de radio <b>R = 40 m</b>. El viento sopla a <b>v = 10 m/s</b>, el aire tiene <b>ρ = 1.2 kg/m³</b> y la turbina convierte <b>C_p = 0.4</b> de la potencia del viento en electricidad. Fija <b>P = ½ρAv³C_p</b> en MW, con 2 decimales (π ≈ 3.14).¦A = πR² = 3.14 × 40² = 5024 m². P = ½ × 1.2 × 5024 × 10³ × 0.4 = 0.6 × 5024 × 1000 × 0.4 = 1205760 W ≈ 1.21 MW.
2¦Duplica el viento¦Con un viento de <b>6 m/s</b> una turbina da <b>150 kW</b>. El viento sube a <b>12 m/s</b> y C_p no cambia. Fija la nueva potencia en kW.¦P ∝ v³, así que duplicar v multiplica la potencia por 2³ = 8: P = 8 × 150 = 1200 kW. El doble de velocidad trae el doble de aire cada segundo, y cada kilogramo lleva 4 veces la energía cinética.
3¦El límite de Betz¦El viento lleva <b>2.0 MW</b> a través del círculo barrido por un rotor. Un vendedor afirma que la turbina convierte <b>1.4 MW</b> de ella en electricidad. ¿Es posible?¦1.4 ÷ 2.0 = 0.7 = 70 %. El aire debe seguir moviéndose para apartarse, así que ningún rotor puede tomar más de 16/27 ≈ 59.3 % de la potencia del viento (el límite de Betz). Las turbinas reales llegan a un 45 a 50 %.
4¦Razón de velocidad de punta¦El rotor (radio <b>R = 40 m</b>) gira a <b>ω = 1.5 rad/s</b> con un viento de <b>v = 10 m/s</b>. Fija la razón de velocidad de punta <b>λ = ωR/v</b>.¦Las puntas de las palas se mueven a ωR = 1.5 × 40 = 60 m/s, así que λ = 60 ÷ 10 = 6: las puntas van 6 veces más rápido que el viento. Las turbinas de tres palas funcionan mejor con λ de unos 6 a 8.
5¦De rad/s a rpm¦Otro rotor gira a <b>ω = 1.57 rad/s</b>. Una vuelta son 2π rad y un minuto son 60 s. Fija su velocidad en rpm (π ≈ 3.14).¦Vueltas por segundo = ω ÷ 2π = 1.57 ÷ 6.28 = 0.25, así que el rotor da 0.25 × 60 = 15 vueltas por minuto: 15 rpm. Los rotores grandes giran despacio, por eso hace falta una caja de engranajes o un generador grande.
6¦Alarma de vibración¦El sensor de vibración de la góndola marca <b>6.2 mm/s</b>. El nivel de alarma es <b>4.5 mm/s</b> y el de disparo (parada automática) es <b>10 mm/s</b>. ¿Qué debe hacer el sistema de vigilancia?¦6.2 mm/s está por encima de la alarma de 4.5 mm/s pero por debajo del disparo de 10 mm/s, así que el sistema da una alarma: la turbina sigue funcionando mientras los ingenieros buscan la causa (una pala desequilibrada, un perno flojo, un rodamiento gastado) antes de que empeore.
7¦Tendencia del rodamiento¦La temperatura del rodamiento principal se registra cada 2 horas: <b>52 °C</b> a las 08:00, <b>56 °C</b> a las 10:00, <b>60 °C</b> a las 12:00 y <b>64 °C</b> a las 14:00, mientras el viento y la potencia se mantienen estables. Si la tendencia sigue, ¿cuándo llega a la alarma de <b>80 °C</b>?¦Sube 4 °C cada 2 horas, es decir, 2 °C por hora. De 64 °C a 80 °C hay 16 °C, y 16 ÷ 2 = 8 horas, así que 14:00 + 8 h = 22:00. Una subida constante con carga constante indica mala lubricación o desgaste, así que hay que revisar el rodamiento antes.
8¦Encuentra la rara¦Cuatro turbinas idénticas en la misma colina envían estas lecturas en el mismo momento. ¿Cuál muestra una <b>anomalía</b> que hay que revisar?¦Viento, rpm y potencia van juntos en las cuatro: un poco más de viento da un poco más de potencia. Pero el aceite de la caja de engranajes de T3 está a 83 °C mientras las demás están a 61 a 63 °C, unos 20 °C más caliente con la misma carga: señal de un rodamiento que falla, un enfriador de aceite obstruido o poco aceite.
`);
LABELS('es', `
power (MW)¦potencia (MW)
power (kW)¦potencia (kW)
tip-speed ratio λ¦razón de velocidad de punta λ
rotor speed (rpm)¦velocidad del rotor (rpm)
Yes: 1.4 MW is less than 2.0 MW¦Sí: 1.4 MW es menos que 2.0 MW
No: 70 % is above the 59.3 % limit¦No: 70 % supera el límite de 59.3 %
Yes: 70 % is under the Betz limit¦Sí: 70 % está bajo el límite de Betz
No: turbines catch at most 30 %¦No: las turbinas captan como mucho un 30 %
Nothing: it is below the trip level¦Nada: está bajo el nivel de disparo
Trip: stop the turbine at once¦Disparo: parar la turbina ya
Alarm: keep running, plan an inspection¦Alarma: seguir funcionando y planear una revisión
Nothing: wind always shakes turbines¦Nada: el viento siempre sacude las turbinas
18:00, after 4 more hours¦18:00, dentro de 4 horas más
22:00, after 8 more hours¦22:00, dentro de 8 horas más
06:00 the next day¦06:00 del día siguiente
Never: it will level off¦Nunca: se estabilizará
T4: it makes the most power¦T4: da la mayor potencia
T2: it makes the least power¦T2: da la menor potencia
T3: gearbox far hotter than the rest¦T3: caja de engranajes mucho más caliente
None: all within normal scatter¦Ninguna: todo dentro de la dispersión normal
blade¦pala
nacelle¦góndola
tower¦torre
blade tip¦punta de pala
alarm¦alarma
trip¦disparo
main bearing¦rodamiento principal
gearbox¦caja de engranajes
`);
