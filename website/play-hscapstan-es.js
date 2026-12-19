/* Real-world game hscapstan (H57, capstan and rope friction): play-screen text in Spanish. */
PLAY('es', `
@hscapstan
h¦Halla el factor de una vuelta, e^(μ × 2π), y multiplica por él una vez por cada vuelta. Para ir al revés, divide la carga entre el factor total.
1¦Vuelta a vuelta¦Un marinero tira con <b>50 N</b>. Tras 1, 2 y 3 vueltas en el tambor, la tensión del cabo es <b>330 N</b>, <b>2170 N</b> y <b>14 300 N</b>. ¿Cómo crece la tensión?¦330 ÷ 50 ≈ 6.6, 2170 ÷ 330 ≈ 6.6 y 14 300 ÷ 2170 ≈ 6.6: cada vuelta multiplica la tensión por el mismo factor. Sumar una cantidad fija daría 50, 330, 610, 890.
2¦Factor por vuelta¦El cabo y el tambor tienen <b>μ = 0.30</b>. Una vuelta completa es <b>θ = 2π</b>. Ajusta el factor <b>e^(μθ)</b> por el que una vuelta multiplica la tensión.¦μθ = 0.30 × 2π ≈ 1.88, y e^1.88 ≈ 6.6. Así, 50 N en el lado de la mano se convierten en unos 330 N tras una vuelta.
3¦Tres vueltas¦Con <b>3 vueltas</b> (× <b>6.59</b> por vuelta) un marinero tira con <b>80 N</b>. Ajusta la carga que puede sujetar el cabo, en kN.¦80 × 6.59³ = 80 × 286 ≈ 22 900 N ≈ 22.9 kN: el peso de unas 2.3 toneladas, sujeto con el tirón de una bolsa de 8 kg.
4¦Cabo con aceite¦El aceite en el cabo reduce la fricción a la mitad, <b>μ = 0.15</b>. Antes, <b>3 vueltas</b> con μ = 0.30 sujetaban el barco. ¿Cuántas vueltas dan ahora el mismo agarre?¦El factor es e^(μθ), así que depende de μ × θ. Con μ a la mitad hace falta el doble de θ: 2 × 3 = 6 vueltas.
5¦¿Hacia dónde?¦El tambor gira y el barco tira fuerte de un extremo. ¿Hacia dónde empuja la fricción del tambor sobre el <b>cabo</b>?¦La tensión baja del lado del barco al lado de la mano, así que a lo largo del cabo algo debe tirar contra el barco: es la fricción del tambor, que apunta hacia la mano.
6¦Sujeta el barco¦Un barco tira con <b>20 000 N</b> de un cabo con <b>3 vueltas</b> (factor total ≈ <b>286</b>). Ajusta el tirón que necesita el marinero en el lado de la mano.¦T_mano = 20 000 ÷ 286 ≈ 70 N: el peso de una bolsa de 7 kg. El tambor motorizado hace el trabajo de verdad.
`);
LABELS('es', `
hand¦mano
ship's pull¦tirón del barco
turn¦vuelta
turns¦vueltas
rope turns¦vueltas
per turn¦por vuelta
before¦antes
seen from above¦visto desde arriba
factor per turn¦factor por vuelta
load (kN)¦carga (kN)
hand pull (N)¦tirón de la mano (N)
By the same factor every turn¦Por el mismo factor en cada vuelta
By the same amount every turn¦En la misma cantidad en cada vuelta
It doubles every turn¦Se duplica en cada vuelta
Only the last turn matters¦Solo cuenta la última vuelta
Towards the hand, against the ship's pull¦Hacia la mano, contra el tirón del barco
Towards the ship, with its pull¦Hacia el barco, con su tirón
Straight into the drum¦Directo hacia el tambor
No friction while the drum turns¦No hay fricción mientras gira
`);
