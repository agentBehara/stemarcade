/* Hydro Dam (hshydro): play-screen text in Spanish. */
PLAY('es', `
@hshydro
h¦Sigue la energía: agua que cae → turbina → generador → transformador → línea. Usa ρ = 1000 kg/m³ y g = 10 m/s². Subir el voltaje n veces reduce la corriente n veces y la pérdida en la línea n² veces.
1¦Potencia del agua¦El agua pasa por las turbinas a <b>20 m³/s</b>. Sube el nivel del agua para fijar la altura de caída h de modo que el agua que cae entregue <b>12 MW</b>. (P = ρgQh con ρ = 1000 kg/m³ y g = 10 m/s²)¦h = P ÷ (ρgQ) = 12,000,000 ÷ (1000 × 10 × 20) = 60 m.
2¦Por la tubería forzada¦La superficie del agua está <b>45 m</b> por encima de la turbina. Sin rozamiento, ¿qué rapidez lleva el agua al llegar al fondo de la tubería forzada?¦mgh = ½mv², así que v = √(2gh) = √(2 × 10 × 45) = √900 = 30 m/s.
3¦Turbina y generador¦El agua que cae entrega <b>20 MW</b>. La turbina tiene un rendimiento del <b>90%</b> y el generador del <b>95%</b>. ¿Cuánta potencia eléctrica sale del generador?¦P_out = 0.90 × 0.95 × 20 = 17.1 MW. Los otros 2.9 MW se pierden como calor y ruido en las máquinas.
4¦El generador¦El generador da <b>6 kV</b> cuando la turbina gira a <b>300 rpm</b>. En una prueba, el mismo generador gira a <b>600 rpm</b>. ¿Qué fem da ahora?¦La fem es proporcional a la rapidez con que gira el imán (ley de Faraday). Doble rapidez, doble fem: 2 × 6 = 12 kV. Más vueltas en la bobina la subirían de la misma forma.
5¦Transformador elevador¦El generador da <b>11 kV</b>. La bobina primaria del transformador elevador tiene <b>500 vueltas</b>. ¿Cuántas vueltas debe tener la secundaria para dar <b>220 kV</b> a la línea?¦Ns ÷ Np = Vs ÷ Vp, así que Ns = 500 × 220 ÷ 11 = 10,000 vueltas, una razón de 20.
6¦Líneas de alto voltaje¦Un pueblo recibe <b>11 MW</b> por una línea de resistencia <b>2 Ω</b>. A <b>11 kV</b> la corriente es 1000 A y la línea pierde I²R = <b>2 MW</b>. ¿Cuánto pierde si la misma potencia se envía a <b>220 kV</b>?¦I = P ÷ V = 11,000,000 ÷ 220,000 = 50 A, así que la pérdida es 50² × 2 = 5000 W = 5 kW. El voltaje es 20 veces mayor, la corriente 20 veces menor y la pérdida 20² = 400 veces menor.
`);
LABELS('es', `
head h (m)¦altura de caída h (m)
speed (m/s)¦rapidez (m/s)
output (MW)¦potencia de salida (MW)
secondary turns¦vueltas secundarias
`);
