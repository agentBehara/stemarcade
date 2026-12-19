/* Physics game hsairtrick (H83, floating ball and fire whirl): play-screen text in Spanish. */
PLAY('es', `
@hsairtrick
h¦Bernoulli: Δp = ½ρv². Flotar quieta significa que el empuje hacia arriba es igual al peso W = mg. Caudal Q = A × v con A = πr². En un flujo que gira hacia dentro, v × r se mantiene igual. A presión constante ρ ∝ 1 ÷ T, con T en kelvin.
1¦Baja presión en el chorro¦Un ventilador lanza un chorro de aire hacia arriba a <b>v = 20 m/s</b>, y una pelota de ping-pong flota en él. El aire tiene <b>ρ = 1.2 kg/m³</b>. Según Bernoulli, la presión en el chorro es menor que en el aire quieto de alrededor en <b>Δp = ½ρv²</b>. Ajusta Δp en pascales.¦Δp = ½ρv² = ½ × 1.2 × 20² = 0.6 × 400 = 240 Pa. Si olvidas el ½ obtienes 480 Pa. Es muy poco frente a los 100 000 Pa de la atmósfera, pero basta para guiar una pelota ligera.
2¦De vuelta al centro¦La pelota se desplaza un poco a la <b>derecha</b> del chorro. Ahora el chorro rápido pasa por su lado <b>izquierdo</b>, mientras que solo aire quieto toca su lado derecho. ¿Qué la devuelve al centro?¦El aire rápido del lado interior (izquierdo) tiene menor presión que el aire quieto del lado exterior (derecho). La mayor presión de fuera empuja la pelota de vuelta al chorro, así que se queda centrada. La gravedad actúa hacia abajo y no puede tirar de ella hacia un lado.
3¦Flotando quieta¦La pelota tiene una masa de <b>2.7 g</b> y flota sin subir ni bajar, así que el aire debe empujarla hacia arriba con una fuerza igual a su peso <b>W = mg</b> (g = 10 m/s²). Ajusta esta fuerza hacia arriba en milinewtons (1 N = 1000 mN).¦m = 2.7 g = 0.0027 kg, así que W = mg = 0.0027 × 10 = 0.027 N = 27 mN. Con fuerzas iguales hacia arriba y hacia abajo la fuerza neta es cero, y la pelota se queda donde está.
4¦Inclina el chorro¦Inclina el ventilador para que el chorro se incline unos <b>25°</b> respecto a la vertical. La pelota sigue colgada en el chorro, un poco por debajo de su línea central. ¿Por qué no se cae?¦El chorro rápido sigue la superficie curva de la pelota y se dobla a su alrededor (el efecto Coanda). Para doblar el aire hace falta menor presión junto a la pelota en el lado del chorro, así que la mayor presión del aire quieto empuja la pelota hacia el chorro. Si lo inclinas demasiado gana el peso: la pelota se cae.
5¦Caudal de aire¦El aire sale de un tubo redondo de <b>4 cm</b> de diámetro a <b>10 m/s</b>. El caudal es <b>Q = A × v</b> con A = πr². Usando π ≈ 3.14, halla Q en litros por segundo (1 m³ = 1000 L), con un decimal.¦r = 2 cm = 0.02 m, así que A = 3.14 × 0.02² = 3.14 × 0.0004 = 0.001256 m². Q = A × v = 0.001256 × 10 = 0.01256 m³/s ≈ 12.6 L/s. Usar el diámetro en vez del radio daría 4 veces más.
6¦Un torbellino de fuego se acelera¦Científicos y bomberos estudian los <b>torbellinos de fuego</b>: el gas caliente que sube atrae aire, el aire empieza a girar y, al moverse hacia dentro, <b>v × r</b> se mantiene igual. El aire gira a <b>0.5 m/s</b> a <b>r = 40 cm</b>. ¿A qué velocidad se mueve a <b>r = 10 cm</b>? (Los torbellinos de fuego son peligrosos: míralos solo como demostración de un profesor o de un museo de ciencias.)¦v₁r₁ = v₂r₂, así que 0.5 × 40 = v₂ × 10 y v₂ = 20 ÷ 10 = 2 m/s. Un cuarto del radio da cuatro veces la velocidad, igual que una patinadora gira más rápido al recoger los brazos.
7¦Alta y delgada¦En un torbellino de fuego la llama se vuelve mucho <b>más alta y delgada</b> que la de un fuego normal del mismo tamaño. ¿Por qué?¦La columna que gira se resiste a mezclarse con el aire frío de alrededor, así que el gas caliente se queda en un núcleo estrecho en vez de esparcirse. La fuerte entrada de aire por abajo aporta más aire (oxígeno) a la combustión, así que la llama arde con más fuerza y el gas caliente sube mucho más alto.
8¦Por qué sube el aire caliente¦El aire a <b>300 K</b> tiene una densidad de <b>1.2 kg/m³</b>. Cerca de la llama se calienta a <b>600 K</b> a la misma presión, y a presión constante <b>ρ ∝ 1 ÷ T</b>. Ajusta la densidad del aire caliente.¦Duplicar la temperatura de 300 K a 600 K reduce la densidad a la mitad: ρ = 1.2 × 300 ÷ 600 = 0.6 kg/m³. El aire caliente, más ligero, es empujado hacia arriba por el aire frío más denso que lo rodea (flotación), y esta corriente ascendente impulsa el torbellino de fuego.
`);
LABELS('es', `
pressure drop (Pa)¦caída de presión (Pa)
upward force (mN)¦fuerza hacia arriba (mN)
flow rate (L/s)¦caudal (L/s)
speed (m/s)¦velocidad (m/s)
density (kg/m³)¦densidad (kg/m³)
still air¦aire quieto
air jet¦chorro de aire
top view¦vista desde arriba
air drawn in¦aire que entra
hot gas rises¦el gas caliente sube
Gravity pulls it back to the middle¦La gravedad la devuelve al centro
Still air pushes it into the low-pressure jet¦El aire quieto la empuja al chorro de baja presión
The jet blows it further out¦El chorro la empuja más hacia fuera
Its spin keeps it steady like a top¦Su giro la estabiliza como una peonza
The ball is too light to feel gravity¦La pelota es tan ligera que no nota la gravedad
The jet still blows straight up¦El chorro sigue soplando hacia arriba
Static charge sticks it to the air¦La carga estática la pega al aire
Stream curves round it: low pressure holds it¦El chorro la rodea: la baja presión la sujeta
Spin holds hot gas together and draws in air¦El giro mantiene unido el gas caliente y atrae aire
The spinning wind brings extra fuel¦El viento que gira trae más combustible
Spinning gas weighs nothing, so it floats¦El gas que gira no pesa nada, así que flota
The spin cools the flame so it stretches¦El giro enfría la llama y la estira
`);
