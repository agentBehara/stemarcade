/* High-school maths game hspoisson (H44, random variables, binomial and Poisson distributions): play-screen text in Spanish. */
PLAY('es', `
@hspoisson
h¦Escribe primero la tabla de x y P(X = x). Para la varianza eleva cada x al cuadrado antes de multiplicar por p y luego resta μ². Para Poisson, pon r en e⁻ᵐ mʳ ÷ r! y recuerda que 0! = 1.
1¦Que sume 1¦Cuando una supervisora revisa la cola, el número de <b>personas en espera</b> X es 0, 1, 2 o 3, con probabilidades <b>k, 2k, 4k y 3k</b>. Halla el valor de <b>k</b>.¦Todas las probabilidades deben sumar 1: k + 2k + 4k + 3k = 10k = 1, así que k = 0.1. Entonces P(X = 2) = 4k = 0.4 es la cola más probable.
2¦Punto de equilibrio¦Un agente atiende X llamadas en 10 minutos, con P(X = 0, 1, 2, 3) = <b>0.2, 0.3, 0.4 y 0.1</b>. Mueve el apoyo hasta la <b>media</b> E(X), donde el gráfico queda en equilibrio.¦E(X) = Σ x·p = 0 × 0.2 + 1 × 0.3 + 2 × 0.4 + 3 × 0.1 = 0.3 + 0.8 + 0.3 = 1.4 llamadas. La media es el punto de equilibrio del gráfico.
3¦¿Qué tan dispersa?¦Para el mismo agente, P(X = 0, 1, 2, 3) = <b>0.2, 0.3, 0.4 y 0.1</b> y la media es <b>μ = 1.4</b>. Halla la <b>varianza</b> Var(X) = Σ x²·p − μ².¦Σ x²·p = 0 × 0.2 + 1 × 0.3 + 4 × 0.4 + 9 × 0.1 = 2.8, así que Var(X) = 2.8 − 1.4² = 2.8 − 1.96 = 0.84 y σ ≈ 0.92.
4¦Llamadas de venta¦Una línea de ventas hace <b>100</b> llamadas al día, y cada llamada termina en venta con probabilidad <b>0.2</b>, de forma independiente. El número de ventas X es binomial. ¿Cuáles son su <b>media</b> y su <b>varianza</b>?¦μ = np = 100 × 0.2 = 20 ventas y σ² = npq = 100 × 0.2 × 0.8 = 16. La desviación típica es √16 = 4, no la varianza.
5¦Un minuto tranquilo¦Las llamadas llegan a una línea de ayuda al azar, en promedio <b>m = 2</b> por minuto, así que el número de llamadas en un minuto sigue una Poisson. Usando <b>e⁻² ≈ 0.135</b>, ¿cuál es la probabilidad de un minuto <b>sin llamadas</b>?¦P(X = 0) = e⁻² × 2⁰ ÷ 0! = e⁻² ≈ 0.135, así que más o menos 1 minuto de cada 7 no tiene llamadas. 1 − 0.135 = 0.865 es la probabilidad de al menos una llamada.
6¦Exactamente dos llamadas¦La misma línea de ayuda recibe en promedio <b>m = 2</b> llamadas por minuto, y <b>e⁻² ≈ 0.135</b>. ¿Cuánto vale <b>P(X = 2)</b>, la probabilidad de exactamente 2 llamadas en un minuto?¦P(X = 2) = e⁻² × 2² ÷ 2! = 0.135 × 4 ÷ 2 ≈ 0.27. En una distribución de Poisson la media y la varianza valen ambas m = 2.
`);
LABELS('es', `
value of k¦valor de k
mean E(X)¦media E(X)
variance Var(X)¦varianza Var(X)
callers on hold¦personas en espera
calls handled in 10 minutes¦llamadas atendidas en 10 minutos
balanced¦en equilibrio
tips right¦se inclina a la derecha
tips left¦se inclina a la izquierda
sales in a day¦ventas en un día
calls this minute¦llamadas este minuto
calls in one minute¦llamadas en un minuto
`);
