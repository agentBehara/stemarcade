/* Thermal Power Plant (hsplant): play-screen text in Spanish. */
PLAY('es', `
@hsplant
h¦Eficiencia = potencia útil que sale ÷ potencia que entra. En la fórmula de Carnot las temperaturas van en kelvin. Multiplica las eficiencias de las etapas como decimales. 1 MW = 1 MJ cada segundo.
1¦El ciclo agua–vapor¦En una central térmica la misma agua pura da vueltas y vueltas, a veces como agua y a veces como vapor. Empezando en la <b>caldera</b>, ¿en qué orden pasa por las partes principales antes de volver a la caldera?¦La caldera produce vapor a alta presión, que se expande en la turbina y la hace girar. El condensador convierte el vapor usado de nuevo en agua, y la bomba empuja esa agua a alta presión de vuelta a la caldera. Bombear agua requiere mucho menos trabajo que comprimir vapor.
2¦Eficiencia global¦El carbón que se quema en la caldera libera calor a <b>1250 MW</b>, y la central envía <b>500 MW</b> de potencia eléctrica a la red. ¿Cuál es la eficiencia global de la central?¦η = P_out ÷ P_in = 500 ÷ 1250 = 0.40 = 40 %. Los otros 750 MW salen como calor, sobre todo en el agua de refrigeración del condensador y en los gases de combustión calientes.
3¦El límite de Carnot¦El vapor entra en la turbina a <b>840 K</b>, y el condensador se enfría con agua a <b>300 K</b>. ¿Cuál es la mayor eficiencia que podría alcanzar cualquier máquina térmica entre estas dos temperaturas? Dala con un decimal.¦η_max = 1 − T_C ÷ T_H = 1 − 300 ÷ 840 ≈ 1 − 0.357 = 0.643, cerca de 64.3 %. Las centrales reales también pierden calor y trabajo por rozamiento y fugas, así que solo alcanzan alrededor del 35–45 %.
4¦Cadena de eficiencias¦La caldera pasa al vapor el <b>90 %</b> del calor del combustible, la turbina convierte en trabajo el <b>45 %</b> de la energía del vapor y el generador tiene una eficiencia del <b>98 %</b>. ¿Cuál es la eficiencia global? Dala con un decimal.¦Multiplica las etapas como decimales: 0.90 × 0.45 × 0.98 = 0.3969, cerca de 39.7 %. La etapa de la turbina, donde el vapor debe ceder su calor al condensador, causa la mayor parte de la pérdida.
5¦Carbón en la cinta¦Una central envía <b>750 MW</b> de potencia eléctrica con una eficiencia global del <b>37.5 %</b>. Su carbón da <b>25 MJ</b> de calor por kilogramo. ¿Cuántos kilogramos de carbón debe traer la cinta transportadora cada segundo?¦Calor necesario = 750 ÷ 0.375 = 2000 MW, es decir, 2000 MJ cada segundo. Carbón = 2000 ÷ 25 = 80 kg/s, que son 288 toneladas cada hora.
6¦Limpiar los gases de combustión¦Antes de subir por la chimenea, los gases de combustión pasan por un <b>precipitador electrostático</b> (ESP), que elimina más del <b>99 %</b> de las cenizas volantes. ¿Cómo atrapa las cenizas?¦Unos cables a un voltaje muy alto dan carga eléctrica a las partículas de polvo, y las placas colectoras conectadas a tierra las atraen. La ceniza se pega a las placas, se sacude hacia unas tolvas y se retira, así que el gas que sale por la chimenea está mucho más limpio.
7¦Agua de refrigeración del condensador¦El condensador debe retirar <b>840 MW</b> de calor. El agua de refrigeración se calienta <b>10 °C</b> al pasar, y el agua tiene <b>c = 4.2 kJ/kg·K</b>. ¿Cuántos kilogramos de agua de refrigeración deben circular cada segundo?¦Cada segundo Q = mcΔT, así que m = 840,000 kW ÷ (4.2 × 10) = 840,000 ÷ 42 = 20,000 kg/s, unas 20 toneladas de agua cada segundo. La torre de refrigeración la enfría de nuevo para que pueda dar otra vuelta.
8¦Subir a 400 kV¦El generador da <b>500 MW</b> a <b>20 kV</b>, una corriente de 25,000 A. El transformador principal eleva el voltaje a <b>400 kV</b> para la red. Con la misma potencia y la misma línea, ¿cómo cambia la pérdida I²R en la línea?¦P = VI, así que con 20 veces más voltaje la misma potencia viaja con 20 veces menos corriente: 25,000 ÷ 20 = 1250 A. La pérdida I²R depende del cuadrado de la corriente, así que baja 20² = 400 veces.
`);
LABELS('es', `
plant efficiency (%)¦eficiencia de la central (%)
Carnot limit (%)¦límite de Carnot (%)
overall efficiency (%)¦eficiencia global (%)
coal (kg/s)¦carbón (kg/s)
cooling water (kg/s)¦agua de refrigeración (kg/s)
boiler → condenser → turbine → pump¦caldera → condensador → turbina → bomba
boiler → turbine → condenser → pump¦caldera → turbina → condensador → bomba
boiler → pump → turbine → condenser¦caldera → bomba → turbina → condensador
boiler → turbine → pump → condenser¦caldera → turbina → bomba → condensador
It burns the ash a second time¦Quema la ceniza por segunda vez
It charges the ash; plates attract it¦Carga la ceniza; las placas la atraen
It dissolves the ash in the steam¦Disuelve la ceniza en el vapor
Magnets pull the ash out¦Unos imanes sacan la ceniza
20 times smaller¦20 veces menor
400 times smaller¦400 veces menor
8000 times smaller¦8000 veces menor
The loss stays the same¦La pérdida sigue igual
ESP¦ESP
boiler¦caldera
coal¦carbón
condenser¦condensador
cooling tower¦torre de refrigeración
generator¦generador
grid¦red
pump¦bomba
stack¦chimenea
transformer¦transformador
turbine¦turbina
`);
