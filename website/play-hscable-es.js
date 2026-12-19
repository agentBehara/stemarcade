/* High-school maths game hscable (H45, hyperbolic functions): play-screen text in Spanish. */
PLAY('es', `
@hscable
h¦En x = ln 2 tienes eˣ = 2 y e⁻ˣ = 1/2. Fíjate en el signo menos: cosh²x − sinh²x = 1, no más como en trigonometría.
1¦Hechas con eˣ¦Usa <b>cosh x = (eˣ + e⁻ˣ)/2</b> y <b>sinh x = (eˣ − e⁻ˣ)/2</b>. En <b>x = ln 2</b>, eˣ = 2 y e⁻ˣ = 1/2. ¿Cuánto valen <b>cosh(ln 2)</b> y <b>sinh(ln 2)</b>, en ese orden?¦cosh(ln 2) = (2 + 1/2)/2 = 5/4 y sinh(ln 2) = (2 − 1/2)/2 = 3/4. Si olvidas tomar la mitad obtienes 5/2 y 3/2.
2¦La identidad del signo menos¦Para cierto x, <b>sinh x = 3/4</b>. Usa la identidad <b>cosh²x − sinh²x = 1</b> (y cosh x ≥ 1) para ajustar el valor de <b>cosh x</b>.¦cosh²x = 1 + (3/4)² = 1 + 9/16 = 25/16, así que cosh x = 5/4 = 1.25. Con el signo más de la trigonometría saldría √(7/16) ≈ 0.66, imposible porque cosh x ≥ 1.
3¦Pendiente del cable¦El cable <b>y = cosh x</b> cuelga entre postes en x = ± ln 2. En el poste derecho <b>sinh x = 3/4</b> y <b>cosh x = 5/4</b>. Halla <b>tanh x</b> ahí.¦tanh x = sinh x ÷ cosh x = (3/4) ÷ (5/4) = 3/5. En el triángulo de pendiente 1 : 3/4 : 5/4 (un triángulo 3-4-5) es el seno del ángulo del cable; 4/5 es 1 ÷ cosh x.
4¦Duplica la entrada¦Con <b>sinh x = 3/4</b> y <b>cosh x = 5/4</b> en x = ln 2, usa <b>sinh 2x = 2 sinh x cosh x</b> para hallar <b>sinh(2 ln 2)</b>.¦sinh 2x = 2 × 3/4 × 5/4 = 30/16 = 15/8. Comprobación: 2x = ln 4, así que (4 − 1/4)/2 = 15/8. 3/2 solo duplica sinh x, y 17/8 es cosh 2x = 25/16 + 9/16.
5¦Altura de los postes¦Una línea eléctrica cuelga como la catenaria <b>y = 20 cosh(x/20)</b> metros sobre un suelo plano. En el centro x = 0, cosh 0 = 1, así que el punto más bajo está a <b>20 m</b>. En cada poste <b>cosh(x/20) = 1.25</b>. Ajusta la <b>altura de la punta de los postes</b>.¦y = 20 × 1.25 = 25 m. El cable cuelga 25 − 20 = 5 m por debajo de las puntas, y los postes están en x = ± 20 ln 2 ≈ ± 13.9 m.
6¦Deshacer sinh con un logaritmo¦La inversa es <b>sinh⁻¹x = ln(x + √(x² + 1))</b>. Halla <b>sinh⁻¹(3/4)</b>.¦√((3/4)² + 1) = √(25/16) = 5/4, así que sinh⁻¹(3/4) = ln(3/4 + 5/4) = ln 2, de acuerdo con sinh(ln 2) = 3/4 de la ronda 1. ln(1/2) sale de restar en vez de sumar.
`);
LABELS('es', `
value of cosh x¦valor de cosh x
pole height (m)¦altura del poste (m)
must equal 1¦debe valer 1
slope triangle at the pole¦triángulo de pendiente en el poste
ground¦suelo
lowest point¦punto más bajo
below the lowest point!¦¡por debajo del punto más bajo!
needed¦necesario
`);
