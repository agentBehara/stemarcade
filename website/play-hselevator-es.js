/* Real-world game hselevator (H132, the smart elevator): play-screen text in Spanish. */
PLAY('es', `
@hselevator
h¦Usa una sola unidad para las longitudes: 1.6 mm = 0.0016 m. El contrapeso anula la cabina y parte de la carga, así que el motor solo eleva la diferencia. Acelerar hacia arriba suma m × a al peso mg del pasajero.
1¦Pulsos por piso¦La polea de tracción tiene una circunferencia de <b>1.6 m</b>, y su encoder envía <b>1000 pulsos</b> por cada vuelta. Halla la distancia que recorre la cabina por cada pulso y luego ajusta cuántos pulsos cuenta el controlador en un piso de <b>3.2 m</b>.¦Distancia por pulso = 1.6 m ÷ 1000 = 0.0016 m = 1.6 mm. Pulsos en un piso = 3.2 m ÷ 0.0016 m = 2000 pulsos.
2¦¿Qué piso?¦Cada pulso equivale a <b>1.6 mm</b> de recorrido, y cada piso mide <b>3.2 m</b> de alto. La cabina parte de la planta baja (piso <b>0</b>) y el controlador cuenta <b>8000 pulsos</b> hacia arriba. Ajusta el piso al que ha llegado la cabina.¦Altura = 8000 × 1.6 mm = 12 800 mm = 12.8 m. Piso = 12.8 ÷ 3.2 = 4, así que la cabina está en el piso 4.
3¦Contrapeso¦Una cabina vacía tiene una masa de <b>1000 kg</b> y su carga nominal es de <b>800 kg</b>. El contrapeso se hace igual a la cabina más el <b>45 %</b> de la carga nominal. Ajusta su masa en kg.¦Contrapeso = 1000 + 0.45 × 800 = 1000 + 360 = 1360 kg. Equilibra la cabina exactamente cuando esta lleva 360 kg, una carga típica.
4¦Cabina llena¦Una cabina llena con su carga nominal tiene una masa de <b>1800 kg</b>, y el contrapeso es de <b>1360 kg</b>. Ajusta el desequilibrio que el motor debe sostener, en kg.¦Desequilibrio = 1800 − 1360 = 440 kg del lado de la cabina. Sin contrapeso, el motor tendría que sostener los 1800 kg completos.
5¦Potencia del motor¦La cabina llena pesa <b>440 kg</b> más que el contrapeso y sube a <b>1 m/s</b> constantes. Ajusta la potencia que debe dar el motor para elevar esa diferencia, en kW (g = 10 m/s², sin rozamiento).¦P = Δm × g × v = 440 × 10 × 1 = 4400 W = 4.4 kW. Elevar toda la cabina de 1800 kg sin contrapeso necesitaría 18 kW.
6¦Sentirse más pesado¦Un pasajero de <b>60 kg</b> está de pie sobre una báscula de baño mientras la cabina acelera hacia arriba a <b>1 m/s²</b>. Ajusta la fuerza con que la báscula empuja al pasajero hacia arriba, en newtons (g = 10 m/s²).¦N − mg = ma, así que N = m(g + a) = 60 × (10 + 1) = 660 N. En reposo la báscula marca 600 N, así que el pasajero se siente 60 N más pesado mientras la cabina acelera.
7¦¿Por qué imanes en los pisos?¦El controlador ya cuenta los pulsos del encoder, pero un sensor en la cabina también lee un <b>imán en cada piso</b>. ¿Por qué hacen falta los imanes?¦Los pulsos miden el giro de la polea, no la cabina misma. Los cables se estiran con la carga y pueden deslizar un poco sobre la polea, así que la cuenta se va desviando poco a poco de la posición real. En cada piso el imán le dice al controlador dónde está exactamente la cabina, y la cuenta se corrige.
8¦Arranque suave¦Por comodidad la cabina acelera a <b>1 m/s²</b> hasta alcanzar su velocidad máxima de <b>2 m/s</b>. Ajusta cuánto dura la aceleración, en segundos.¦t = v ÷ a = 2 ÷ 1 = 2 s. En ese tiempo la cabina recorre ½ × 1 × 2² = 2 m, menos de un piso.
`);
LABELS('es', `
traction sheave¦polea de tracción
encoder¦encoder
counterweight¦contrapeso
elevator car¦cabina
rated load¦carga nominal
motor¦motor
bathroom scale¦báscula de baño
floor magnet¦imán de piso
pulses per floor¦pulsos por piso
floor number¦número de piso
counterweight (kg)¦contrapeso (kg)
imbalance (kg)¦desequilibrio (kg)
lift motor power (kW)¦potencia del motor (kW)
apparent weight (N)¦peso aparente (N)
time to full speed (s)¦tiempo hasta velocidad máxima (s)
Magnets hold the car level with each floor¦Los imanes nivelan la cabina con cada piso
Ropes stretch and slip, so counts drift¦Cables que se estiran desvían la cuenta
The encoder only counts while going up¦El encoder solo cuenta cuando sube
Magnets slow the car down before a stop¦Los imanes frenan la cabina antes de parar
`);
