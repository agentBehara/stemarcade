/* Real-world game hsfuelcell (H123, the hydrogen fuel cell): play-screen text in Spanish. */
PLAY('es', `
@hsfuelcell
h¦Cuenta primero los electrones: cada H₂ da 2. La corriente es carga por segundo, y 1 mol de electrones lleva 96 500 C. Las celdas en serie suman sus voltajes.
1¦A través de la membrana¦El hidrógeno reacciona en el <b>ánodo</b> y el oxígeno en el <b>cátodo</b>, con una fina <b>membrana</b> de plástico entre ellos. ¿Qué partículas llevan la carga eléctrica a través de la membrana?¦En el ánodo H₂ → 2H⁺ + 2e⁻. La membrana solo deja pasar los iones H⁺ (protones) y bloquea los electrones, que deben dar la vuelta por el cable exterior a través de la lámpara: ese flujo es la corriente útil. H₂ y H₂O no tienen carga.
2¦Dónde se forma el agua¦El único producto de la celda es <b>agua</b>. ¿En qué parte de la celda se forma el agua?¦Los iones H⁺ llegan al cátodo por la membrana y los electrones por el cable, y allí se encuentran con el oxígeno: O₂ + 4H⁺ + 4e⁻ → 2H₂O. El agua sale con el aire por el lado del cátodo.
3¦Electrones por H₂¦En el ánodo cada molécula de hidrógeno se divide: <b>H₂ → 2H⁺ + 2e⁻</b>. ¿Cuántos moles de electrones liberan <b>2 mol</b> de H₂?¦Cada H₂ da 2 electrones, así que 1 mol de H₂ da 2 mol de e⁻, y 2 mol de H₂ dan 2 × 2 = 4 mol de e⁻.
4¦Corriente del hidrógeno¦Una celda usa <b>0.001 mol</b> de H₂ cada segundo, y cada H₂ da <b>2 electrones</b>. Un mol de electrones lleva <b>96 500 C</b> de carga. ¿Qué corriente da la celda, en amperios?¦Electrones por segundo = 0.001 × 2 = 0.002 mol/s. Corriente = carga por segundo = 0.002 × 96 500 = 193 C/s = 193 A.
5¦Voltaje de la pila¦Con carga, cada celda da unos <b>0.7 V</b>. Una pila tiene <b>100 celdas</b> conectadas en serie. Fija el voltaje de toda la pila.¦En serie los voltajes de las celdas se suman: 100 × 0.7 V = 70 V. Una sola celda es demasiado débil para mover un motor, por eso se apilan.
6¦Potencia de la pila¦La pila da <b>70 V</b> mientras una corriente de <b>200 A</b> pasa por la carga. Fija su potencia eléctrica en kW.¦P = V × I = 70 × 200 = 14 000 W = 14 kW.
7¦Eficiencia¦El hidrógeno usado cada segundo contiene <b>28 kW</b> de energía química, y la pila entrega <b>14 kW</b> de potencia eléctrica. Fija su eficiencia en %.¦η = P_out ÷ P_in = 14 ÷ 28 = 0.50 = 50 %. Los otros 28 − 14 = 14 kW se convierten en calor, que el sistema de refrigeración se lleva (o usa para calentar un edificio).
8¦Otra vuelta¦No todo el hidrógeno reacciona en una sola pasada por el ánodo. Una pequeña <b>bomba</b> devuelve a la entrada el hidrógeno que sale. ¿Por qué?¦El hidrógeno que sale del ánodo no ha reaccionado, así que sigue siendo combustible. La bomba lo mezcla con hidrógeno nuevo en la entrada, y así casi todo acaba reaccionando en vez de desperdiciarse.
`);
LABELS('es', `
lamp¦lámpara
hydrogen in¦entra hidrógeno
air in¦entra aire
air out¦sale aire
air and water out¦salen aire y agua
pump¦bomba
anode¦ánodo
cathode¦cátodo
membrane¦membrana
electricity¦electricidad
heat¦calor
electrons (mol)¦electrones (mol)
cell current (A)¦corriente de la celda (A)
stack voltage (V)¦voltaje de la pila (V)
stack power (kW)¦potencia de la pila (kW)
stack efficiency (%)¦eficiencia de la pila (%)
Electrons, taking a short cut¦Electrones, por un atajo
Hydrogen molecules (H₂)¦Moléculas de hidrógeno, H₂
Hydrogen ions (H⁺, protons)¦Iones de hidrógeno, H⁺
Water molecules (H₂O)¦Moléculas de agua, H₂O
At the anode, where H₂ comes in¦En el ánodo, donde entra el H₂
At the cathode, with the oxygen¦En el cátodo, con el oxígeno
Inside the membrane, half-way¦Dentro de la membrana, a mitad
In the hydrogen recirculation loop¦En el circuito de retorno del hidrógeno
To cool the stack with cold gas¦Para enfriar la pila con gas frío
Each H₂ must pass twice to split¦Cada H₂ debe pasar dos veces para dividirse
To turn it into oxygen for the cathode¦Para convertirlo en oxígeno para el cátodo
It is unused fuel; none is wasted¦Es combustible sin usar; nada se pierde
`);
