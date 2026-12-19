/* High-school physics game hsebeam (H58, electron beam welder): play-screen text in Spanish. */
PLAY('es', `
@hsebeam
h¦Pasa primero a unidades SI: kV × 1000 da V, mA ÷ 1000 da A. La corriente convencional siempre apunta hacia donde se movería la carga positiva: en contra de los electrones.
1¦¿Hacia dónde va la corriente?¦Los electrones salen del cañón a <b>−60 kV</b> y viajan <b>hacia abajo</b> hasta el tambor conectado a tierra. ¿Hacia dónde fluye la <b>corriente convencional</b> en el haz?¦La corriente convencional va hacia donde se movería la carga positiva, así que apunta al revés que los electrones: hacia arriba, del tambor al cañón. La carga en movimiento es una corriente, incluso en el vacío y sin cable.
2¦Potencia del haz¦El cañón está a <b>−60 kV</b> y el tambor a <b>0 V</b>, así que el haz atraviesa <b>60 kV</b>. La corriente del haz es <b>50 mA</b>. Ajusta la potencia del haz <b>P = VI</b> en kW.¦P = VI = 60 000 V × 0.050 A = 3 000 W = 3 kW. Cada segundo la fuente entrega 3 000 J al haz, que se convierten en calor donde golpea el titanio.
3¦Un electrón¦Al atravesar <b>60 kV</b>, cada electrón gana <b>60 keV</b>. Con <b>1 eV = 1.6 × 10⁻¹⁹ J</b>, ajusta su energía en unidades de <b>10⁻¹⁵ J</b>.¦E = eV = 60 000 × 1.6 × 10⁻¹⁹ J = 9.6 × 10⁻¹⁵ J. Un electronvoltio es simplemente la energía que gana un electrón al atravesar 1 V.
4¦Contar electrones¦La corriente del haz es <b>50 mA</b> y cada electrón lleva <b>e = 1.6 × 10⁻¹⁹ C</b>. ¿Cuántos electrones llegan al tambor cada segundo? Ajusta <b>n = I/e</b> en unidades de <b>10¹⁶</b> por segundo.¦n = I/e = 0.050 ÷ 1.6 × 10⁻¹⁹ = 3.125 × 10¹⁷ = 31.25 × 10¹⁶ electrones cada segundo. Incluso una corriente pequeña es un número enorme de electrones.
5¦Una soldadura¦El haz entrega <b>3 kW</b> y cada tambor se suelda durante <b>4 s</b> mientras da una vuelta. Ajusta la energía entregada en una soldadura, en kJ.¦E = Pt = 3 kW × 4 s = 12 kJ, todo concentrado en una línea fina alrededor del borde: suficiente para fundir el titanio, que funde a unos 1670 °C.
6¦¿Por qué el vacío?¦Una bomba mantiene la cámara de soldadura en <b>vacío</b>. ¿Por qué lo necesita el haz de electrones?¦Las moléculas de aire chocarían con los electrones, dispersando el haz y quitándole energía, así que no podría llegar a un punto fino y caliente. Los electrones existen en todas partes, y el vacío no cambia un punto de fusión.
`);
LABELS('es', `
vacuum pump¦bomba de vacío
vacuum¦vacío
HV supply¦fuente de AT
titanium drums¦tambores de titanio
electron gun¦cañón de electrones
beam current¦corriente del haz
electrons¦electrones
conventional current¦corriente convencional
beam power (kW)¦potencia del haz (kW)
weld pool, cut through the seam¦baño de soldadura, corte de la costura
one electron, gun to drum¦un electrón, del cañón al tambor
energy gained (×10⁻¹⁵ J)¦energía ganada (×10⁻¹⁵ J)
electrons arriving in 1 s¦electrones que llegan en 1 s
power during one weld¦potencia durante una soldadura
energy delivered (kJ)¦energía entregada (kJ)
energy (×10⁻¹⁵ J)¦energía (×10⁻¹⁵ J)
electrons per second (×10¹⁶)¦electrones por segundo (×10¹⁶)
energy per weld (kJ)¦energía por soldadura (kJ)
Up, from the drum to the gun¦Hacia arriba, del tambor al cañón
Down, with the electrons¦Hacia abajo, con los electrones
No current: it is a vacuum¦Sin corriente: es el vacío
Both ways at once¦En ambos sentidos a la vez
Air would scatter and slow the electrons¦El aire dispersaría y frenaría los electrones
Electrons only exist in a vacuum¦Los electrones solo existen en el vacío
Vacuum lowers titanium's melting point¦El vacío baja el punto de fusión del titanio
To stop the drum rusting¦Para que el tambor no se oxide
`);
