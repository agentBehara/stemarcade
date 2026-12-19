/* Maths game hsnn (H111, neural networks): play-screen text in Spanish. */
PLAY('es', `
@hsnn
h¦Multiplica cada entrada por su propio peso, luego súmalas y añade el sesgo. En el descenso de gradiente, resta la tasa de aprendizaje por la pendiente. En una capa densa, no olvides un sesgo por cada neurona de salida.
1¦Perceptrón¦Un perceptrón tiene entradas <b>x = (2, 1, 3)</b>, pesos <b>w = (0.5, −1, 1)</b> y sesgo <b>b = −1.5</b>. Ajusta su suma ponderada <b>z = w·x + b</b>. Su salida escalón es 1 cuando z ≥ 0 y 0 en otro caso.¦z = 0.5 × 2 + (−1) × 1 + 1 × 3 + (−1.5) = 1 − 1 + 3 − 1.5 = 1.5. Como z ≥ 0, la salida escalón es 1: el perceptrón se activa.
2¦ReLU y sigmoide¦Dos neuronas ReLU reciben <b>z = 3</b> y <b>z = −2</b>, y una neurona sigmoide recibe <b>z = 0</b>. Con <b>ReLU(z) = max(0, z)</b> y <b>σ(z) = 1/(1 + e⁻ᶻ)</b>, ajusta la suma de las tres salidas.¦ReLU(3) = 3, ReLU(−2) = 0 porque los negativos se cortan a 0, y σ(0) = 1/(1 + 1) = 0.5. Suma = 3 + 0 + 0.5 = 3.5.
3¦Error cuadrático medio¦Un modelo predice <b>ŷ = 2, 5, 4, 3</b> para cuatro datos cuyos valores reales son <b>y = 3, 5, 2, 4</b>. Ajusta el error cuadrático medio, la media de <b>(y − ŷ)²</b>.¦Errores: 3 − 2 = 1, 5 − 5 = 0, 2 − 4 = −2, 4 − 3 = 1. Cuadrados: 1, 0, 4, 1, suma 6. ECM = 6 ÷ 4 = 1.5. Al elevar al cuadrado, el fallo de 2 cuenta cuatro veces más que un fallo de 1.
4¦Paso de descenso de gradiente¦Un peso está en <b>w = 2</b>, la pendiente de la pérdida allí es <b>∂L/∂w = 4</b> y la tasa de aprendizaje es <b>η = 0.1</b>. Ajusta el nuevo peso tras un paso <b>w ← w − η·∂L/∂w</b>.¦w ← 2 − 0.1 × 4 = 2 − 0.4 = 1.6. El paso va contra la pendiente, cuesta abajo hacia una pérdida menor; sumar daría 2.4 y subiría la cuesta.
5¦Salida de la convolución¦Una imagen de <b>32 × 32</b> pasa por una convolución con un filtro de <b>4 × 4</b>, relleno <b>p = 1</b> y paso <b>s = 2</b>. Ajusta el ancho de la salida, <b>(n − k + 2p)/s + 1</b>.¦(32 − 4 + 2 × 1)/2 + 1 = 30/2 + 1 = 15 + 1 = 16, así que la salida es de 16 × 16. Sin relleno y con paso 1, una imagen de 28 × 28 y un filtro de 5 × 5 dan 28 − 5 + 1 = 24.
6¦Capa densa¦Una capa densa une <b>64</b> entradas con <b>10</b> neuronas de salida. Cada entrada tiene su propio peso hacia cada salida, y cada salida tiene un sesgo. Ajusta el número de parámetros entrenables.¦Pesos: 64 × 10 = 640. Sesgos: uno por salida, 10. Parámetros = 640 + 10 = 650. Olvidar los sesgos da 640.
7¦La red adecuada¦Un hospital quiere IA para tres tareas: <b>lecturas del pulso cada hora</b>, <b>radiografías</b> y <b>notas escritas por los médicos</b>. ¿Qué familia de redes conviene a cada una?¦Una RNN/LSTM lleva una memoria a lo largo de una secuencia en el tiempo, una CNN desliza pequeños filtros sobre una imagen para hallar bordes y formas, y un transformer usa la atención para relacionar palabras en cualquier parte de un texto. Hoy los transformers también manejan bien series largas e imágenes.
8¦Dropout¦Mientras una red se entrena, el <b>dropout</b> apaga en cada paso un conjunto aleatorio distinto de neuronas ocultas; para la prueba se vuelven a usar todas. ¿Para qué sirve el dropout?¦Con neuronas al azar ausentes, la red no puede apoyarse en unas pocas neuronas que memorizan los datos de entrenamiento, así que aprende rasgos repartidos que también funcionan con datos nuevos: menos sobreajuste. En la prueba vuelven a trabajar todas las neuronas.
`);
LABELS('es', `
weighted sum z¦suma ponderada z
sum of outputs¦suma de las salidas
mean squared error¦error cuadrático medio
new weight w¦nuevo peso w
output width¦ancho de salida
parameters¦parámetros
Readings: CNN · X-rays: LSTM · notes: transformer¦Lecturas: CNN · radiografías: LSTM · notas: transformer
Readings: LSTM · X-rays: CNN · notes: transformer¦Lecturas: LSTM · radiografías: CNN · notas: transformer
Readings: transformer · X-rays: LSTM · notes: CNN¦Lecturas: transformer · radiografías: LSTM · notas: CNN
One small dense network suits all three¦Una red densa pequeña sirve para las tres
Faster training by skipping data¦Entrenar más rápido saltando datos
Removing wrong examples from the data¦Quitar ejemplos erróneos de los datos
Less overfitting: no neuron can be relied on¦Menos sobreajuste: no se puede depender de ninguna neurona
A smaller finished network¦Una red final más pequeña
`);
