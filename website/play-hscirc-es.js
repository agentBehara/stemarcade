/* High-school physics game hscirc (H17, circular motion): play-screen text in Spanish. */
PLAY('es', `
@hscirc
h¦Pasa las vueltas por segundo a ω multiplicando por 2π y luego usa v = ωr. En cualquier curva, busca la fuerza que apunta al centro e iguálala a mv²/r.
1¦Velocidad del ventilador¦Un ventilador de mesa gira a <b>300</b> revoluciones por minuto. ¿Cuál es su velocidad angular <b>ω = 2πf</b>, en rad/s? (π ≈ 3.14)¦300 revoluciones por minuto ÷ 60 = 5 revoluciones por segundo, así que f = 5 Hz y ω = 2π × 5 = 10π ≈ 31.4 rad/s.
2¦Cabina de la noria¦Una noria gigante de radio <b>15 m</b> gira a <b>ω = 0.4 rad/s</b>. Ajusta la rapidez de una cabina en su borde, <b>v = ωr</b>.¦v = ωr = 0.4 × 15 = 6 m/s. Todas las cabinas tienen la misma ω; un punto más cerca del centro se movería más despacio.
3¦Centrifugado¦El tambor de una lavadora de radio <b>0.25 m</b> gira a <b>ω = 40 rad/s</b>. ¿Cuál es la aceleración centrípeta de un calcetín pegado a la pared del tambor, <b>a = ω²r</b>, en m/s²?¦a = ω²r = 40² × 0.25 = 1600 × 0.25 = 400 m/s², unas 40 veces g. La pared empuja el calcetín hacia dentro, pero el agua escapa por los agujeros.
4¦Curva plana¦Un coche de <b>1000 kg</b> recorre una curva plana de radio <b>80 m</b>. El rozamiento puede dar como máximo <b>μmg = 5000 N</b> hacia un lado (μ = 0.5). Halla la mayor rapidez a la que el rozamiento aún puede aportar <b>mv²/r</b>.¦mv²/r = μmg da v = √(μgr) = √(0.5 × 10 × 80) = √400 = 20 m/s. Si va más rápido, el coche necesita más de 5000 N y derrapa hacia fuera.
5¦Arriba del rizo¦El rizo de una montaña rusa tiene radio <b>10 m</b>. A la <b>rapidez mínima</b> la vía no empuja nada en lo alto, así que solo la gravedad da la fuerza centrípeta: <b>mg = mv²/r</b>. Ajusta esa rapidez.¦g = v²/r, así que v = √(gr) = √(10 × 10) = 10 m/s. Si va más despacio, la gravedad separa el carro de la vía.
6¦Rapidez abajo¦Otro rizo tiene radio <b>8 m</b> y no hay rozamiento. El carro necesita <b>√(gr)</b> arriba y debe subir <b>2r</b> para llegar. ¿Cuál es la rapidez mínima <b>abajo</b>?¦Energía: v² abajo = gr + 2g(2r) = 5gr = 5 × 10 × 8 = 400, así que v = √(5gr) = 20 m/s. 8.9 m/s es solo la rapidez necesaria arriba.
`);
LABELS('es', `
speed (m/s)¦rapidez (m/s)
speed at top (m/s)¦rapidez arriba (m/s)
friction limit¦límite de rozamiento
grips¦se agarra
skids!¦¡derrapa!
stays on track¦sigue en la vía
falls off!¦¡se cae!
`);
