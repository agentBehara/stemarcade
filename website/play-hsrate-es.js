/* Reaction Clock (hsrate): play-screen text in Spanish. */
PLAY('es', `
@hsrate
h¦Compara dos experimentos: cociente de velocidades = (cociente de concentraciones)ⁿ. En primer orden, cuenta vidas medias: después de n de ellas queda (½)ⁿ. Orden cero significa una gráfica en línea recta.
1¦Orden a partir de velocidades iniciales¦Experimento 1: [A] = <b>0.10 M</b>, velocidad inicial <b>2.0 × 10⁻³ M/s</b>. Experimento 2: [A] = <b>0.20 M</b>, velocidad inicial <b>8.0 × 10⁻³ M/s</b>. Ajusta el orden n de la reacción respecto a A para que la curva pase por los dos puntos.¦Al duplicar [A], la velocidad se multiplica por 8.0 ÷ 2.0 = 4 = 2², así que el orden es 2 y velocidad = k[A]².
2¦Unidades de k¦Una reacción es de <b>segundo orden</b>: velocidad = k[A]². La velocidad se mide en <b>M s⁻¹</b> (M = mol/L). ¿Cuáles son las unidades de la constante de velocidad <b>k</b>?¦k = velocidad ÷ [A]² = (M s⁻¹) ÷ M² = M⁻¹ s⁻¹. M s⁻¹ es la unidad del orden cero y s⁻¹ la del primer orden.
3¦Vidas medias¦Una descomposición de primer orden tiene k = <b>0.0693 min⁻¹</b>. El matraz empieza con <b>80 g</b> de reactivo. ¿Cuántos gramos quedan después de <b>40 min</b>?¦t½ = 0.693 ÷ 0.0693 = 10 min, así que 40 min son 4 vidas medias: 80 → 40 → 20 → 10 → 5 g.
4¦Casi terminada¦Una reacción de primer orden tiene k = <b>0.02303 min⁻¹</b>. Lleva el cronómetro hasta el momento en que ha reaccionado el <b>90%</b> del reactivo. Usa t = (2.303 ÷ k) log(100 ÷ (100 − x)) y log 10 = 1.¦Cuando ha reaccionado el 90%, queda el 10%: t = (2.303 ÷ 0.02303) × log(100 ÷ 10) = 100 × 1 = 100 min.
5¦Vida media de orden cero¦Una reacción de orden cero sobre la superficie de un catalizador empieza con [A]₀ = <b>0.50 M</b> y k = <b>0.010 M/min</b>. Lleva el cronómetro hasta su vida media.¦t½ = [A]₀ ÷ 2k = 0.50 ÷ (2 × 0.010) = 25 min. La recta baja 0.010 M cada minuto, y a los 25 min ya se han consumido 0.25 M.
6¦Caliéntalo¦La velocidad de una reacción <b>se duplica por cada 10 °C</b> de aumento. El matraz se calienta de <b>25 °C</b> a <b>65 °C</b>. ¿Por qué factor aumenta la velocidad?¦65 − 25 = 40 °C son cuatro pasos de 10 °C, así que la velocidad se duplica cuatro veces: 2⁴ = 2 × 2 × 2 × 2 = 16. Cuatro pasos no son ×4, porque cada paso multiplica.
`);
LABELS('es', `
order n¦orden n
mass left (g)¦masa restante (g)
time (min)¦tiempo (min)
half-life (min)¦vida media (min)
rate¦velocidad
left¦queda
`);
