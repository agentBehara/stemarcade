/* High-school physics game hsgen (H54, AC generator): play-screen text in Spanish. */
PLAY('es', `
@hsgen
h¦Divide las rpm entre 60 para obtener vueltas por segundo: esa es la frecuencia. Para el pico, multiplica N, B, A y ω. La f.e.m. es máxima cuando el flujo cambia más rápido, no cuando el flujo es máximo.
1¦El mayor empuje¦Observa la bobina y la gráfica. ¿En qué posición es <b>máxima la f.e.m.</b> inducida?¦La f.e.m. es NBAω sen ωt, máxima cuando el plano de la bobina está a lo largo del campo: sus lados largos cortan entonces las líneas de campo lo más rápido posible. Frente a los polos, el flujo es máximo pero no cambia, así que e = 0.
2¦Frecuencia de red¦La bobina de un generador gira a <b>1500</b> rpm. Cada vuelta produce un ciclo completo de CA. Ajusta la <b>frecuencia</b> de su salida en Hz.¦1500 vueltas por minuto ÷ 60 = 25 vueltas por segundo, y cada vuelta da un ciclo, así que f = 25 Hz. Un generador de 2 polos necesita 3000 rpm para la red de 50 Hz.
3¦F.e.m. de pico¦Una bobina tiene <b>100</b> espiras de área <b>0.05 m²</b> y gira a <b>ω = 50 rad/s</b> en un campo de <b>0.2 T</b>. Ajusta la f.e.m. de pico <b>e₀ = NBAω</b>.¦e₀ = NBAω = 100 × 0.2 × 0.05 × 50 = 50 V. La salida oscila entonces entre +50 V y −50 V dos veces en cada vuelta.
4¦Doble velocidad¦La velocidad de la bobina pasa de <b>600</b> rpm a <b>1200</b> rpm. ¿Qué le ocurre a la salida?¦El doble de rpm significa el doble de vueltas por segundo (frecuencia × 2) y el doble de ω, así que e₀ = NBAω también se duplica. La gráfica se hace más alta y más apretada.
5¦Valor eficaz¦El pico de la salida es <b>141 V</b>. Ajusta su valor <b>eficaz (r.m.s.)</b> <b>V_rms = V₀/√2</b>: la tensión continua constante que calentaría igual una lámpara.¦V_rms = 141 ÷ 1.41 ≈ 100 V. La tensión solo está en su pico un instante, así que calienta como 100 V de continua. Del mismo modo, la red de 230 V tiene picos de unos 325 V.
6¦Anillo partido¦Los anillos rozantes se cambian por un <b>conmutador de anillo partido</b> que invierte las conexiones de la bobina cada media vuelta. ¿Qué salida obtienes?¦Cada vez que la f.e.m. de la bobina se invierte, el anillo partido intercambia las escobillas, así que la corriente exterior siempre va en un sentido: continua pulsante, gráfica Q. Eso es una dinamo de continua, no una batería constante.
`);
LABELS('es', `
lamp¦lámpara
looking along the axle¦visto a lo largo del eje
e.m.f. against time¦f.e.m. frente al tiempo
animation slowed down¦animación ralentizada
turns¦espiras
before: 600 rpm¦antes: 600 rpm
after: 1200 rpm¦después: 1200 rpm
split ring¦anillo partido
frequency (Hz)¦frecuencia (Hz)
peak e.m.f. (V)¦f.e.m. de pico (V)
r.m.s. voltage (V)¦tensión eficaz (V)
Coil plane parallel to the field¦Plano de la bobina paralelo al campo
Coil plane facing the poles¦Plano de la bobina frente a los polos
When the flux through it is largest¦Cuando el flujo que la atraviesa es máximo
The same at every position¦Igual en todas las posiciones
Peak e.m.f. and frequency both double¦Se duplican el pico y la frecuencia
Peak e.m.f. doubles, frequency stays the same¦El pico se duplica, la frecuencia no cambia
Frequency doubles, peak e.m.f. stays the same¦La frecuencia se duplica, el pico no cambia
Both stay the same¦Ninguno cambia
Graph Q: a DC dynamo¦Gráfica Q: una dinamo de continua
Graph P: still AC¦Gráfica P: sigue siendo alterna
Graph Q: an electric motor¦Gráfica Q: un motor eléctrico
A flat line, like a battery¦Una línea plana, como una batería
`);
