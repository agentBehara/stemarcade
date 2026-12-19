/* Real-world game hspid (H164, feedback control): play-screen text in Spanish. */
PLAY('es', `
@hspid
h¦Primero halla el error (objetivo − medido) y luego multiplícalo por la ganancia. Para la frecuencia del bucle, 1 s = 1000 ms. Para frenar, suma la distancia recorrida mientras reacciona y la distancia de frenado v² ÷ 2a.
1¦Bucle cerrado¦El robot de equilibrio mide su inclinación y mueve sus ruedas para corregirla, una y otra vez: es un controlador de <b>bucle cerrado</b>. ¿Cuál de estas máquinas es <b>también</b> de bucle cerrado?¦El control de crucero mide la velocidad del coche, la compara con la velocidad fijada y cambia la fuerza del motor para corregir el error, igual que un termostato. La tostadora, el aspersor y el ventilador funcionan como se les programó y nunca comprueban el resultado: son de bucle abierto.
2¦Empujar de vuelta¦El robot se inclina <b>4°</b> hacia delante. Su ganancia P es de <b>5 %</b> de potencia del motor por cada grado de inclinación. ¿Cuánta potencia del motor envía el término P a las ruedas?¦Corrección = ganancia × error = 5 × 4 = 20 % de potencia del motor, que lleva las ruedas hacia delante, bajo la inclinación, para devolver el robot a la vertical.
3¦La inclinación a la mitad¦Un empujón deja el robot inclinado <b>8°</b>. Cada paso de control reduce la inclinación a la mitad. ¿Cuál es la inclinación después de <b>3</b> pasos de control?¦8 → 4 → 2 → 1: reducir a la mitad tres veces es dividir entre 2³ = 8, así que 8 ÷ 8 = 1°.
4¦Velocidad del bucle¦El controlador lee el sensor de inclinación y corrige los motores <b>200 veces por segundo</b>. ¿Cuánto dura un paso de control, en milisegundos?¦1 s = 1000 ms, así que un paso dura 1000 ÷ 200 = 5 ms. En 5 ms el robot apenas se mueve; por eso un bucle tan rápido puede mantenerlo derecho.
5¦La inclinación que se queda¦Ahora el robot lleva una <b>carga</b> a un lado. Con el <b>término P solo</b> se queda con una pequeña inclinación que nunca desaparece. ¿Qué la elimina?¦Una inclinación pequeña da solo un pequeño empuje P, demasiado débil para sostener la carga, así que la inclinación se queda. El término I suma el error a lo largo del tiempo, así que una inclinación que dura produce un empuje cada vez mayor hasta que desaparece. D solo reacciona a los cambios, y una inclinación fija no cambia.
6¦Demasiada ganancia¦Una ingeniera sube la <b>ganancia P</b> <b>muchísimo</b>. ¿Qué hace el robot y qué término ayuda?¦Cada corrección es ahora demasiado grande, así que el robot pasa de la vertical y vuelve otra vez: se pasa y tiembla. El término D reacciona a lo rápido que cambia la inclinación y frena cada oscilación, amortiguándola; bajar la ganancia P también ayuda.
7¦Control de crucero¦El control de crucero de un coche está fijado en <b>25 m/s</b>, pero cuesta arriba el coche baja a <b>22 m/s</b>. La ganancia P es de <b>400 N por m/s</b> de error. ¿Cuánta fuerza extra del motor pide el controlador?¦Error = 25 − 22 = 3 m/s. Fuerza extra = 400 × 3 = 1200 N. Cuando el coche acelera, el error y la fuerza extra disminuyen.
8¦Frenar a tiempo¦Un robot de reparto avanza a <b>1 m/s</b> cuando su sensor ve un obstáculo. Tarda <b>0.2 s</b> en reaccionar y luego frena a <b>0.5 m/s²</b>. ¿Qué distancia recorre desde que ve el obstáculo hasta que se detiene?¦Mientras reacciona recorre 1 × 0.2 = 0.2 m. La frenada ocupa v² ÷ 2a = 1² ÷ (2 × 0.5) = 1 m. Total 0.2 + 1 = 1.2 m.
`);
LABELS('es', `
tilt sensor¦sensor de inclinación
controller¦controlador
motor¦motor
battery¦batería
lean¦inclinación
time¦tiempo
control step¦paso de control
tilt readings¦lecturas de inclinación
load¦carga
P gain¦ganancia P
set speed¦velocidad fijada
obstacle¦obstáculo
motor correction (%)¦corrección del motor (%)
lean after 3 steps (°)¦inclinación tras 3 pasos (°)
time per step (ms)¦tiempo por paso (ms)
extra engine force (N)¦fuerza extra del motor (N)
stopping distance (m)¦distancia de parada (m)
Toaster that pops after a set time¦Tostadora que salta tras un tiempo fijo
Cruise control holding a set speed¦Control de crucero a velocidad fija
Sprinkler running on a timetable¦Aspersor que sigue un horario
Fan left on at full speed¦Ventilador siempre a máxima velocidad
Turn the P gain down¦Bajar la ganancia P
Add an I term that adds up past error¦Añadir un término I que suma el error pasado
Add a D term for fast changes¦Añadir un término D para cambios rápidos
Run the loop less often¦Ejecutar el bucle con menos frecuencia
Balances faster and stays still¦Se equilibra antes y queda quieto
Overshoots and shakes; D damps it¦Se pasa y tiembla; D lo amortigua
Leans more; an I term fixes it¦Se inclina más; un término I lo arregla
Nothing changes; gain does not matter¦Nada cambia; la ganancia no importa
`);
