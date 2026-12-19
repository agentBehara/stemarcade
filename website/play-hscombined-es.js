/* Real-world game hscombined (H121, the combined cycle plant): play-screen text in Spanish. */
PLAY('es', `
@hscombined
h¦Eficiencia = potencia útil que sale ÷ potencia que entra; multiplica por 100 para tener un porcentaje. La energía se conserva: lo que no se convierte en electricidad sale como calor. Comprueba siempre qué entrada usa cada cociente: el calor del combustible o el calor de los gases de escape.
1¦Eficiencia de la turbina de gas¦La turbina de gas quema combustible que libera <b>100 MW</b> de calor, y su generador da <b>40 MW</b> de potencia eléctrica. Fija su eficiencia en %.¦η = P_out ÷ Q_in = 40 MW ÷ 100 MW = 0.40 = 40 %.
2¦Calor en los gases de escape¦La turbina de gas recibe <b>100 MW</b> de calor del combustible y da <b>40 MW</b> de electricidad. ¿Cuánto calor sale aproximadamente con sus gases de escape calientes, en MW? Ignora las pequeñas pérdidas.¦La energía se conserva: 100 MW − 40 MW = 60 MW salen con los gases de escape calientes (sin contar las pequeñas pérdidas por la carcasa y los cojinetes).
3¦Eficiencia total¦El calor de escape hierve agua, y la <b>turbina de vapor</b> da otros <b>20 MW</b>. Junto con los <b>40 MW</b> de la turbina de gas, ambas funcionan con los mismos <b>100 MW</b> de calor del combustible. Fija la eficiencia total de la central, en %.¦Potencia eléctrica total = 40 + 20 = 60 MW con los mismos 100 MW de calor del combustible, así que η = 60 ÷ 100 = 0.60 = 60 %.
4¦Eficiencia del ciclo de vapor¦El ciclo de vapor recibe <b>60 MW</b> de calor de escape y produce <b>20 MW</b> de electricidad. Fija su eficiencia, al % entero más cercano.¦η_steam = 20 MW ÷ 60 MW ≈ 0.33 ≈ 33 %. Es menor que el 40 % de la turbina de gas porque su calor llega a una temperatura mucho más baja.
5¦Enfriar los gases de escape¦Los gases de escape entran en la caldera de recuperación de calor a <b>600 °C</b> y salen hacia la chimenea a <b>100 °C</b>. ¿Cuántos °C los enfría la caldera?¦ΔT = 600 − 100 = 500 °C. La caldera toma este calor de los gases para calentar el agua, hervirla y sobrecalentar el vapor.
6¦Combustible ahorrado¦Para producir <b>60 MW</b> de electricidad, la central combinada quema <b>100 MW</b> de calor del combustible. Una central con solo un <b>40 %</b> de eficiencia necesitaría más combustible para los mismos <b>60 MW</b>. ¿Cuánto menos combustible quema la central combinada?¦La central del 40 % necesita 60 ÷ 0.40 = 150 MW de calor del combustible; la central combinada necesita 100 MW. Ahorra 150 − 100 = 50 MW, y 50 ÷ 150 = 1/3: un tercio menos de combustible, y un tercio menos de CO₂.
7¦¿Para qué el condensador?¦Después de la turbina de vapor, el vapor entra en un <b>condensador</b>, enfriado con agua fría, donde vuelve a ser agua líquida. ¿Por qué lo necesita la central?¦Al condensar el vapor se crea una presión muy baja después de la turbina, así que el vapor se expande más y hace más trabajo sobre los álabes. El agua condensada es pura, y la bomba la devuelve a la caldera, así que la misma agua da vueltas una y otra vez.
8¦Gas tibio en la chimenea¦El gas sale por la chimenea a unos <b>100 °C</b>, no a temperatura ambiente. ¿Por qué no se enfría más en la caldera?¦Al quemar combustible se forma vapor de agua y algunos gases ácidos. Si se enfría demasiado, el vapor se condensa en gotas ácidas que corroen los tubos y la chimenea. Y un gas cerca de 100 °C está demasiado frío para hervir agua de forma útil, así que más tubos costarían mucho para muy poco vapor.
`);
LABELS('es', `
air¦aire
fuel¦combustible
compressor¦compresor
heat recovery boiler¦caldera de recuperación
chimney¦chimenea
condenser¦condensador
cooling water¦agua de refrigeración
generator¦generador
gas temperature¦temperatura del gas
efficiency (%)¦eficiencia (%)
exhaust heat (MW)¦calor de escape (MW)
overall efficiency (%)¦eficiencia total (%)
steam cycle efficiency (%)¦eficiencia del ciclo de vapor (%)
temperature drop (°C)¦descenso de temperatura (°C)
20 % less: 60 % minus 40 %¦20 % menos: 60 % menos 40 %
A third less: 100 MW, not 150 MW¦Un tercio menos: 100 MW, no 150 MW
40 % less: 60 MW, not 100 MW¦40 % menos: 60 MW, no 100 MW
60 % less: it is 60 % efficient¦60 % menos: su eficiencia es del 60 %
It cools the turbine so the blades do not melt¦Enfría la turbina para que no se fundan los álabes
It stores spare steam for when demand is high¦Guarda vapor de sobra para cuando sube la demanda
Low pressure after it: more work; water reused¦Baja presión tras él: más trabajo; agua reutilizada
It cleans the smoke before the chimney¦Limpia el humo antes de la chimenea
Cooler gas would slow down the gas turbine¦Un gas más frío frenaría la turbina de gas
The boiler tubes would freeze in cold gas¦Los tubos de la caldera se congelarían con gas frío
Heat cannot leave a gas below 100 °C¦El calor no puede salir de un gas por debajo de 100 °C
Acid droplets would form; too cool to boil water¦Se formarían gotas ácidas; muy frío para hervir agua
`);
