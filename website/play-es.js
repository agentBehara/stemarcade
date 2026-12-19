/* Español: misiones, pistas y explicaciones de las respuestas de los juegos por rondas. Aún sin revisar por docentes hispanohablantes.
   Format: @gameid, then h¦hint and N¦round title¦mission¦why (see i18n-play.js). */
PLAY('es', `
@threshold
h¦Función por tramos: calcula cada tramo por separado. Punto de equilibrio: costo fijo ÷ ganancia por unidad. Umbral exponencial: aísla la exponencial y aplica ln a ambos lados.
1¦Factura eléctrica del centro de datos¦La tarifa es <b>$0.10/kWh por los primeros 1000 kWh</b> y <b>$0.15/kWh por encima</b>. El presupuesto mensual es <b>$250</b>. ¿Cuánta energía puedes usar como máximo?¦El primer tramo cuesta $100. Los $150 restantes pagan 150 / 0.15 = 1000 kWh más → 2000 kWh.
2¦Empresa de impresión 3D¦La impresora cuesta <b>$1200</b> al inicio. Cada pieza cuesta <b>$3</b> de material y se vende a <b>$7</b>. ¿Cuántas piezas hacen falta para llegar al <b>punto de equilibrio</b>?¦Ganancia por pieza = 7 − 3 = $4. 1200 / 4 = 300 piezas.
3¦Carga del flash de la cámara¦El condensador del flash se carga según <b>V = 12(1 − e^(−t/2))</b> voltios (t en segundos). El flash está listo a <b>9 V</b>. ¿Cuándo está listo?¦9 = 12(1 − e^(−t/2)) → e^(−t/2) = 0.25 → t = −2 ln 0.25 = 2.77 s.
4¦Enfriamiento del motor (ley de Newton)¦En un garaje a <b>20 °C</b>, un refrigerante a <b>90 °C</b> se enfría según <b>T = 20 + 70e^(−0.1t)</b> (t en minutos). ¿Cuándo llega a <b>60 °C</b>?¦60 = 20 + 70e^(−0.1t) → e^(−0.1t) = 40/70 → t = 10 ln(1.75) = 5.60 min.
@packer
h¦Punto medio = promedio de las x, promedio de las y. Distancia: d = √(Δx² + Δy²) debe cumplir el mínimo. Prueba del cono: el ángulo entre la dirección del sensor y el objetivo debe ser menor que el semiángulo; usa el producto punto.
1¦Antena repetidora¦Dos torres de radio están en <b>(2, 3)</b> y <b>(10, 7)</b>. Coloca el repetidor exactamente en su <b>punto medio</b>.¦M = ((2+10)/2, (3+7)/2) = (6, 5).
2¦Bastidor de servidores en una sala caliente¦Coloca el centro del bastidor <b>al menos a 3 m de ambos calefactores</b>, en (3, 4) y (9, 4), y <b>a menos de 2.5 m de la rejilla de aire frío</b> en (6, 7.5).¦Sirve cualquier punto dentro del círculo de la rejilla y fuera de los dos círculos de los calefactores: es la región factible formada por círculos.
3¦Campo de visión del radar¦Un radar en el origen mira en la dirección <b>(4, 3)</b>; ve hasta <b>±25°</b> de esa dirección y hasta <b>10 km</b>. Coloca el dron donde el radar pueda verlo (x, y en km).¦cos θ = (4x + 3y)/(5·r) debe ser al menos cos 25° = 0.906, con r ≤ 10 km.
4¦Ventilador en un soporte de esquina¦Un soporte en forma de triángulo rectángulo tiene catetos de <b>6 cm</b> y <b>8 cm</b>. ¿Cuál es el radio del <b>ventilador circular más grande</b> que cabe dentro (circunferencia inscrita)?¦Hipotenusa c = 10. En un triángulo rectángulo r = (a + b − c)/2 = (6 + 8 − 10)/2 = 2 cm.
5¦Aletas del disipador¦La base del disipador mide <b>10 cm</b> de ancho. Cada aleta tiene <b>0.2 cm</b> de grosor y entre aletas debe haber <b>0.6 cm de aire</b>. ¿Cuántas aletas caben?¦Para n aletas: 0.2n + 0.6(n − 1) ≤ 10 → 0.8n ≤ 10.6 → n = 13. Cada aleta extra añade superficie para sacar el calor.
@crank
h¦Circunferencia unitaria: cos es la coordenada x y sin la coordenada y. Longitud de arco s = rθ solo en radianes. Ley del coseno: c² = a² + b² − 2ab cos C.
1¦Posición de la manivela¦En la circunferencia unitaria, pon la manivela en el ángulo donde <b>cos θ = −0.5</b> y <b>sin θ es positivo</b>.¦cos θ = −0.5 ocurre en 120° y 240°; sin es positivo solo en 120° (2π/3 rad).
2¦Rodillo de la cinta transportadora¦Un rodillo de <b>0.3 m</b> de radio gira <b>10 radianes</b>. ¿Cuánto avanza la cinta?¦s = rθ = 0.3 × 10 = 3 m. (10 rad ≈ 573°, unas 1.6 vueltas.)
3¦Cables de la grúa¦Dos cables de grúa miden <b>20 m</b> y <b>30 m</b> y se unen en la punta de la pluma con un ángulo de <b>50°</b>. ¿Qué distancia separa sus extremos? (ley del coseno)¦c² = 20² + 30² − 2·20·30·cos 50° = 1300 − 771.3 = 528.7 → c = 23.0 m.
4¦Posición del pistón¦Un motor tiene radio de manivela <b>r = 5 cm</b> y biela <b>L = 15 cm</b>. Con la manivela a <b>60°</b>, ¿a qué distancia del eje está el pasador del pistón? x = r cos θ + √(L² − r² sin² θ).¦x = 5 cos 60° + √(225 − 25 sin² 60°) = 2.5 + 14.36 = 16.86 cm.
@datadesk
h¦Mediana: ordena y toma el valor central. σ: promedio de los cuadrados de las distancias a la media, luego raíz cuadrada. Pendiente de regresión: Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)². El margen de error baja con √n.
1¦Latencia del servidor¦Tiempos de respuesta (ms): <b>12, 15, 11, 40, 13, 14, 16, 12, 13, 90, 14</b>. Dos peticiones se atascaron. ¿Cuál es la latencia <b>mediana</b>?¦En orden: 11 12 12 13 13 14 14 15 16 40 90 → el 6.º de 11 es 14 ms. La media (22.7 ms) sube por los dos valores atípicos.
2¦Dispersión de la duración de baterías¦Cinco baterías de teléfono duraron <b>8, 10, 12, 10, 10</b> horas. ¿Cuál es la <b>desviación estándar poblacional σ</b>?¦Media = 10. Cuadrados de las desviaciones: 4, 0, 4, 0, 0 → promedio 1.6 → σ = √1.6 = 1.26 h.
3¦Combustible vs velocidad (regresión)¦Pruebas: <b>(50 km/h, 5 L), (70 km/h, 6 L), (90 km/h, 7.1 L), (110 km/h, 8 L)</b>. Halla la <b>pendiente de mínimos cuadrados</b> (litros por km/h).¦x̄ = 80, ȳ = 6.525. Σ(x−x̄)(y−ȳ) = 101, Σ(x−x̄)² = 2000 → b = 0.0505 L/(km/h).
4¦Encuesta a conductores¦El <b>60%</b> de <b>400</b> conductores quiere autobuses autónomos. ¿De cuántos puntos porcentuales es el <b>margen de error al 95%</b>?¦ME = 1.96·√(0.6 × 0.4 / 400) = 0.048 → ±4.8 puntos; el apoyo real puede estar entre 55.2% y 64.8%.
@markov
h¦Paso de la matriz: nuevo A = 0.9·A + 0.3·B. Estado estacionario: lo que entra = lo que sale. Límite: a qué valor se acerca cuando t crece. Singularidad: donde el denominador es cero. Paramétricas: halla t primero y sustitúyelo en x(t).
1¦Tráfico en dos pasos¦Cada minuto el <b>90%</b> de los usuarios del servidor A se queda y el 10% pasa a B; el <b>30%</b> de B pasa a A. Al inicio hay <b>1000 en A</b> y 0 en B. ¿Cuántos hay en A tras <b>2 minutos</b>?¦Paso 1: A = 900, B = 100. Paso 2: A = 0.9×900 + 0.3×100 = 840.
2¦Reparto a largo plazo¦Con la misma matriz, ¿qué <b>porcentaje</b> de usuarios queda en el servidor A a largo plazo (estado estacionario)?¦En el estado estacionario los flujos se igualan: 0.1·A = 0.3·B, A + B = 100% → A = 75%.
3¦Límite de la infusión¦El nivel del medicamento es <b>C(t) = 50t / (t + 5)</b> mg/L. ¿A qué valor se acerca C cuando <b>t → ∞</b>?¦Divide numerador y denominador entre t: 50 / (1 + 5/t) → 50. Se acerca, pero nunca llega a 50.
4¦Singularidad del circuito del sensor¦La corriente del sensor es <b>I = 12 / (R − 4)</b> amperios. ¿Con qué resistencia <b>R</b> falla el modelo (división entre cero)?¦El denominador R − 4 = 0 en R = 4 Ω: una asíntota vertical. Cerca de ahí, un cambio pequeño de R manda la corriente a ±∞.
5¦Punto de aterrizaje del dron¦Un dron de reparto sigue <b>x(t) = 4t</b>, <b>y(t) = 20t − 5t²</b> (metros, segundos). ¿Dónde aterriza (y vuelve a 0)? Da x.¦y = 0 → t(20 − 5t) = 0 → t = 4 s. Entonces x = 4 × 4 = 16 m.
@diffeq
h¦dy/dt = ky: la cantidad se multiplica por e^k por unidad de tiempo (tiempo de duplicación = ln 2 / k). Razones relacionadas: deriva la fórmula respecto al tiempo. Las curvas logísticas crecen más rápido a la mitad del máximo. Distancia: divide el tiempo donde v cambia de signo.
1¦Cultivo de bacterias¦Las bacterias siguen <b>dN/dt = kN</b> y se duplican cada <b>20 minutos</b>. Empezando con <b>100</b>, ¿cuántas hay después de <b>1 hora</b>?¦k = ln 2 / 20. N = 100·e^(60k) = 100 × 2³ = 800.
2¦Enfriamiento del servidor¦En una sala a <b>20 °C</b>, un servidor a <b>90 °C</b> se enfría según <b>dT/dt = −0.1(T − 20)</b> (por minuto). ¿Cuánto vale T después de <b>10 minutos</b>?¦Solución: T = 20 + 70e^(−0.1t). En t = 10: 20 + 70e^(−1) = 45.75 °C.
3¦Catéter de balón (razones relacionadas)¦El radio de un balón esférico crece a <b>2 mm/s</b>. Cuando el radio es <b>10 mm</b>, ¿con qué rapidez crece el volumen? (V = 4/3 πr³)¦dV/dt = 4πr²·dr/dt = 4π × 100 × 2 = 2513 mm³/s.
4¦Crecimiento máximo de la app¦Los usuarios de una nueva app de hospital crecen según <b>P(t) = 1000 / (1 + 99e^(−0.5t))</b> (t en semanas). ¿Cuándo es el crecimiento <b>más rápido</b>?¦Una curva logística crece más rápido a la mitad del máximo: 500 = 1000/(1 + 99e^(−0.5t)) → t = 2 ln 99 = 9.19 semanas.
5¦Recorrido del robot de reparto¦La velocidad de un robot de almacén es <b>v(t) = 6 − 2t</b> m/s para <b>0 ≤ t ≤ 5</b> s (negativa = hacia atrás). ¿Qué <b>distancia total</b> recorre?¦v = 0 en t = 3. Avanza 9 m y retrocede 4 m. Distancia total 13 m; el desplazamiento es solo 5 m.
@solver
h¦Deshaz las operaciones en orden inverso: primero suma/resta, luego multiplicación/división. En una ecuación literal trata las demás letras como números.
1¦Tarifa del taxi¦Un taxi cobra <b>$3 + $2.50 por milla</b>. Tu viaje costó <b>$28</b>. ¿Cuántas millas fueron? (3 + 2.5m = 28)¦2.5m = 25 → m = 10 millas.
2¦Presupuesto del plan de datos¦Un plan cuesta <b>$20 + $0.50 por GB</b>. El presupuesto es <b>$45 o menos</b>. ¿Cuántos datos <b>como máximo</b>? (20 + 0.5g ≤ 45)¦0.5g ≤ 25 → g ≤ 50 GB.
3¦Control de fiebre¦Un termómetro estadounidense marca <b>98.6 °F</b>. Despeja C en F = 9/5·C + 32. ¿Cuál es la temperatura en °C?¦C = 5/9 (F − 32) = 5/9 × 66.6 = 37 °C.
4¦Diseño de la cerca¦Un corral rectangular usa <b>50 m</b> de cerca y mide <b>15 m</b> de largo. Despeja W en P = 2L + 2W. ¿Cuál es el ancho?¦W = (P − 2L)/2 = (50 − 30)/2 = 10 m.
@slopes
h¦Pendiente = subida/avance. Paralelas → misma pendiente. Perpendiculares → invierte la fracción y cambia el signo. Luego halla b con un punto conocido.
1¦Rampa para silla de ruedas¦La rampa debe tener una pendiente de <b>1 : 12</b> y subir <b>0.5 m</b> hasta la puerta. ¿Qué longitud horizontal necesita?¦Longitud = subida / pendiente = 0.5 × 12 = 6 m.
2¦Vía de servicio paralela¦La autopista es <b>y = 2x + 1</b>. La vía de servicio debe ser <b>paralela</b> y pasar por el depósito <b>(3, 4)</b>. ¿Cuál es su ordenada al origen b?¦Misma pendiente 2: 4 = 2·3 + b → b = −2. Vía: y = 2x − 2.
3¦Tubo de desagüe perpendicular¦El canalón del techo tiene pendiente <b>3/4</b>. El tubo de desagüe debe unirse a él en <b>ángulo recto</b>. ¿Qué pendiente tiene el tubo?¦El recíproco negativo de 3/4 es −4/3 ≈ −1.33; (3/4)(−4/3) = −1.
4¦Recta de carga de la batería¦La recta de carga pasa por <b>(2 h, 5 unidades)</b> y baja con pendiente <b>−3</b> por hora. ¿Cuál es la <b>ordenada al origen</b> (carga inicial)?¦y − 5 = −3(x − 2) → y = −3x + 11.
@quadsolve
h¦Factoriza si los números son fáciles; si no, x = (−b ± √(b² − 4ac))/2a. Vértice en x = −b/2a. Si b² − 4ac < 0, las raíces son complejas.
1¦Terreno del jardín¦Un jardín rectangular mide <b>5 m más de largo que de ancho</b> y tiene <b>84 m²</b>: x(x + 5) = 84. Factoriza x² + 5x − 84 = 0 y halla el ancho.¦x² + 5x − 84 = (x + 12)(x − 7) = 0 → x = 7 m (−12 no puede ser una longitud).
2¦Chorro de la fuente¦El chorro sigue <b>h = −2x² + 12x − 10</b>. Completa el cuadrado para escribirlo en forma de vértice. ¿Cuál es la <b>altura máxima</b>?¦−2(x − 3)² + 18 − 10 = −2(x − 3)² + 8 → máximo 8 m en x = 3.
3¦Bengala de rescate¦Se dispara una bengala desde una cubierta a 2 m: <b>h = −4.9t² + 20t + 2</b>. Con la fórmula cuadrática: ¿cuándo toca el agua?¦t = (20 + 20.96)/9.8 = 4.18 s (la otra raíz es negativa).
4¦Circuito oscilante¦El circuito cumple <b>x² + 2x + 5 = 0</b>. El discriminante es negativo, así que las raíces son complejas: x = −1 ± <b>?</b>i. ¿Cuál es la parte imaginaria?¦x = (−2 ± √−16)/2 = −1 ± 2i. Raíces complejas → la corriente oscila.
@congruence
h¦Cuenta lo que conoces: tres lados (SSS), dos lados y el ángulo entre ellos (SAS), dos ángulos y un lado (ASA/AAS), o hipotenusa + cateto en un triángulo rectángulo (HL). Dos lados y un ángulo que no está entre ellos (SSA) no basta.
1¦Paneles de la armadura del puente¦Dos triángulos de la armadura tienen <b>los tres lados</b> iguales: 3 m, 4 m, 5 m. ¿Qué criterio prueba la congruencia?¦SSS: tres pares de lados iguales.
2¦Hastiales del techo¦Dos hastiales tienen dos vigas iguales <b>y el ángulo entre ellas</b> igual. ¿Qué criterio?¦SAS: dos lados y el ángulo comprendido.
3¦Riostras de la grúa — ¡trampa!¦Dos riostras tienen dos lados iguales y un ángulo igual que <b>no</b> está entre esos lados. ¿Se pueden certificar como congruentes?¦SSA puede dar dos triángulos distintos: el caso ambiguo. ¡No basta!
4¦Soportes de la escalera¦Dos soportes en ángulo recto tienen <b>hipotenusas</b> iguales y un <b>cateto</b> igual. ¿Qué criterio?¦HL: hipotenusa-cateto, solo para triángulos rectángulos.
5¦Escalera de bomberos¦Una escalera de <b>10 m</b> se apoya formando <b>60°</b> con el suelo. ¿A qué altura llega en la pared?¦Altura = 10 sin 60° = 8.66 m (triángulo 30-60-90).
6¦Diagonal de la baldosa¦Una baldosa cuadrada tiene <b>lado 4 cm</b>. ¿Cuánto mide su diagonal? (triángulo 45-45-90)¦Diagonal = lado × √2 = 4√2 = 5.66 cm.
@transform
h¦Primero identifica la forma básica. Luego, ¿a dónde fue el punto «ancla»? El vértice en x² y |x|, el punto inicial en √x, el cruce de las asíntotas en 1/x y (0, 1) en 2ˣ.
1¦Mapa de altura del dron¦Ajusta la trayectoria del dron: desplaza la parábola <b>2 a la derecha</b> y <b>1 hacia arriba</b>.¦y = 1·x², desplazada a (2, 1).
2¦Cumbre del techo (valor absoluto)¦Un techo a dos aguas es un |x| invertido con la cumbre en <b>(−1, 3)</b>. Constrúyelo.¦y = −1·|x|, desplazada a (−1, 3).
3¦Sensor de caudal (raíz cuadrada)¦El sensor marca <b>2√(x − 1)</b>: estira por 2 y desplaza 1 a la derecha.¦y = 2·√x, desplazada a (1, 0).
4¦Brillo de la lente (racional)¦La intensidad de la luz sigue <b>1/(x − 3) + 2</b>. Pon las asíntotas en x = 3 e y = 2.¦y = 1·1/x, desplazada a (3, 2).
5¦Ahorro vs deuda (exponencial)¦El saldo es <b>2^(x + 1) − 4</b>. Desplaza 1 a la izquierda y 4 hacia abajo.¦y = 1·2ˣ, desplazada a (−1, −4).
@inverse
h¦Composición: de dentro hacia fuera. Inversa: intercambia entrada y salida y despeja. Variación inversa: k = x·y es constante. Ecuaciones con radicales: eleva al cuadrado ambos lados y comprueba cada respuesta.
1¦Conversor de viaje¦f(x) = 1.6x pasa millas a km, y g(x) = 1000x pasa km a metros. ¿Cuánto vale <b>g(f(5))</b>?¦f(5) = 8 km, g(8) = 8000 m.
2¦Pantalla del horno¦El horno convierte °F a °C con C(F) = 5/9(F − 32). Usa la <b>inversa</b> para hallar a cuántos °F equivalen <b>100 °C</b>.¦F = 9/5·C + 32 = 180 + 32 = 212 °F.
3¦Tanque de buceo (ley de Boyle)¦La presión del gas es inversamente proporcional al volumen: <b>P = k/V</b>. A 3 L la presión es 200 kPa. ¿Cuánto es a <b>5 L</b>?¦k = 200 × 3 = 600 → P = 600/5 = 120 kPa.
4¦Ecuación de la tirolesa (raíz extraña)¦Resuelve <b>√(x + 7) = x − 5</b>. Al elevar al cuadrado salen dos respuestas; una es extraña. ¿Qué x funciona de verdad?¦x² − 11x + 18 = 0 → x = 9 o 2. Comprobación: √16 = 4 = 9 − 5 ✓; √9 = 3 ≠ 2 − 5 ✗.
5¦Dos bombas¦La bomba A vacía un sótano inundado en <b>6 h</b> y la bomba B en <b>3 h</b>. ¿Cuánto tardan juntas? (1/t = 1/6 + 1/3)¦1/t = 1/6 + 2/6 = 1/2 → t = 2 h.
@polynomial
h¦Raíces: iguala cada factor a cero. Teorema del resto: calcula P(a). Comportamiento en los extremos: mira solo el término de mayor grado.
1¦Diseño de la pista¦La altura de la pista es <b>P(x) = (x + 2)(x − 1)(x − 4)</b>. ¿Dónde cruza la pista el nivel del suelo <b>más a la derecha</b>?¦Raíces: −2, 1, 4. La más a la derecha es x = 4.
2¦Prueba rápida (teorema del resto)¦¿Cuál es el resto de dividir <b>x³ − 3x² + 2x + 5</b> entre <b>(x − 2)</b>? Sin división larga.¦P(2) = 8 − 12 + 4 + 5 = 5.
3¦Pista en forma de valle¦Un tramo de pista es <b>P(x) = −2x⁴ + 3x² + 1</b>. ¿Hacia dónde van los extremos?¦Término principal −2x⁴: grado par, negativo → ambos extremos hacia abajo.
4¦Búsqueda del factor¦¿Para qué <b>k</b> es (x − 1) un factor de <b>x³ + kx − 4</b>? (P(1) = 0)¦P(1) = 1 + k − 4 = 0 → k = 3.
@logrules
h¦Descompón los números en potencias de la base: 8 = 2³, 16 = 2⁴. Producto → suma los logaritmos; cociente → réstalos; potencia → multiplica.
1¦Paquetes de datos¦Un router duplica su capacidad en cada mejora. Calcula <b>log₂(8 · 16)</b>.¦log₂ 8 + log₂ 16 = 3 + 4 = 7.
2¦Ingeniero de sonido¦Simplifica <b>log(1000) − log(10)</b> (base 10).¦log(1000/10) = log 100 = 2.
3¦Bacterias que se triplican¦Un cultivo se triplica cada hora. ¿Cuándo es <b>81 veces</b> el inicial? Resuelve <b>3ˣ = 81</b>.¦81 = 3⁴, así que x = 4.
4¦Comparación de terremotos¦¿Cuántas veces mayor es la <b>amplitud de onda</b> de un terremoto de magnitud <b>7</b> frente a uno de magnitud <b>5</b>? (Richter es el log₁₀ de la amplitud.)¦Diferencia de 2 en una escala log₁₀ → 10² = 100 veces.
5¦Ecuación del sensor (raíz extraña)¦Resuelve <b>log₂ x + log₂(x − 2) = 3</b>.¦x² − 2x − 8 = 0 → x = 4 o −2. El log de un número negativo no está definido, así que x = 4.
@circles
h¦Completa los cuadrados para leer el centro y el radio. Arco: primero pasa los grados a radianes. Cuerda y tangente: traza el radio y usa Pitágoras.
1¦Zona del aspersor¦Un aspersor riega <b>x² − 6x + y² − 4y − 12 = 0</b>. Completa los cuadrados: ¿cuál es el radio?¦(x − 3)² + (y − 2)² = 25 → r = 5 m, centro (3, 2).
2¦Arco de la rotonda¦Una rotonda tiene radio <b>10 m</b>. Un auto recorre <b>72°</b> alrededor. ¿Qué distancia recorre?¦72° = 0.4π rad → s = 10 × 0.4π = 12.57 m.
3¦Nivel de agua en la tubería¦En una tubería de radio <b>13 cm</b>, la superficie del agua está <b>5 cm</b> por debajo del centro. ¿Qué ancho tiene la superficie del agua (cuerda)?¦2√(13² − 5²) = 2√144 = 24 cm.
4¦Correa hacia la polea¦Una correa sale de un punto a <b>10 cm</b> del centro de la polea y toca tangencialmente una polea de radio <b>6 cm</b>. ¿Cuánto mide ese tramo recto?¦Radio ⟂ tangente: √(10² − 6²) = 8 cm.
5¦Tanque de agua esférico¦Un tanque esférico tiene radio <b>3 m</b>. ¿Cuántos m² de acero necesita su superficie?¦A = 4πr² = 36π ≈ 113.1 m².
@twoway
h¦En las preguntas «dado que», mira solo la fila o columna de esa condición. Para probar la independencia compara P(A | B) con P(A).
1¦Encuesta de la temporada de gripe¦Se encuestó a 200 estudiantes (tabla). ¿Cuánto vale <b>P(gripe)</b> para un estudiante al azar?¦60 de 200 tuvieron gripe → 0.30.
2¦Entre los vacunados¦Entre los estudiantes <b>vacunados</b>, ¿cuánto vale <b>P(gripe | vacunado)</b>?¦15 de 150 tuvieron gripe → 0.10.
3¦¿Sirve la vacuna?¦Compara P(gripe | vacunado) = 0.10 con P(gripe) = 0.30. ¿Son <b>independientes</b> la gripe y la vacunación?¦0.10 ≠ 0.30, así que no son independientes: la vacuna cambia la probabilidad de gripe.
4¦Juego de dados¦Se lanzan dos dados (36 resultados igual de probables). ¿Cuánto vale <b>P(suma = 7)</b>?¦(1,6) (2,5) (3,4) (4,3) (5,2) (6,1): 6 de 36 = 1/6 ≈ 0.167.
@hypothesis
h¦Binomial: elige cuáles k intentos tienen éxito (C(n,k)) y multiplica las probabilidades. Prueba: error estándar = σ/√n, luego z = diferencia ÷ error estándar.
1¦Defectos en chips¦El 10% de los chips sale defectuoso. En una muestra de <b>5</b>, ¿cuál es la probabilidad de que <b>exactamente 2</b> sean defectuosos?¦C(5,2)(0.1)²(0.9)³ = 10 × 0.01 × 0.729 = 0.0729.
2¦Devoluciones esperadas¦El 3% de los pedidos en línea se devuelve. De <b>200</b> pedidos, ¿cuántas devoluciones se <b>esperan</b>?¦E[X] = np = 200 × 0.03 = 6.
3¦Afirmación sobre baterías — estadístico de prueba¦El fabricante afirma que las baterías duran <b>μ = 10 h</b> (σ = 1.2 h). Pruebas <b>36</b> y obtienes una media de <b>9.6 h</b>. ¿Cuánto vale z?¦Error estándar = 1.2/√36 = 0.2. z = (9.6 − 10)/0.2 = −2.0.
4¦Afirmación sobre baterías — decisión¦Tu z = −2.0. Con un <b>nivel de significancia del 5%</b> (|z| > 1.96), ¿qué concluyes sobre la afirmación de 10 horas?¦|−2.0| > 1.96: si la afirmación fuera cierta, una muestra tan baja saldría menos del 5% de las veces; por eso la rechazamos.
@identity
h¦Dibuja un triángulo rectángulo de hipotenusa 1: si sin θ = 0.6, los catetos son 0.6 y 0.8. Entonces tan = opuesto/adyacente y sin 2θ = 2·sin·cos.
1¦Inclinación del panel¦Para el ángulo de elevación del sol θ, <b>sin θ = 0.6</b> (θ agudo). ¿Cuánto vale <b>cos θ</b>?¦cos θ = √(1 − 0.36) = 0.8.
2¦Razón de la sombra¦Con sin θ = 0.6 y cos θ = 0.8 halla <b>tan θ</b>: la razón entre la altura del poste y su sombra.¦tan θ = 0.6/0.8 = 0.75.
3¦Ángulo del reflector¦Un espejo duplica el ángulo: halla <b>sin 2θ</b> con la identidad del ángulo doble.¦2 × 0.6 × 0.8 = 0.96.
4¦Faro giratorio¦El haz de un faro se mueve por una pared según <b>y = tan(2t)</b>. ¿Cada cuánto se repite el patrón (periodo)?¦Periodo de tan(Bx) = π/B = π/2 ≈ 1.57.
@fitcheck
h¦IQR = Q3 − Q1; valla = Q3 + 1.5·IQR. Si r está cerca de ±1 la recta ajusta bien; el signo da la dirección. Residuo = observado − predicho. Elige el modelo con R² cerca de 1 que además encaje con la forma de los datos.
1¦Diagrama de caja de respuestas del servidor¦Los tiempos de respuesta tienen <b>Q1 = 12 ms</b> y <b>Q3 = 20 ms</b>. ¿Por encima de qué valor es un <b>valor atípico</b>?¦IQR = 8 → valla = 20 + 1.5 × 8 = 32 ms.
2¦Entrenamiento vs tiempo de carrera¦Quienes entrenan más terminan sistemáticamente más rápido (nube ajustada y descendente). ¿Qué correlación encaja?¦Descendente (negativa) y ajustada (fuerte) → r ≈ −0.9.
3¦Residuo de la predicción de combustible¦La recta de regresión predice <b>9.05 L</b> a 130 km/h; el auto usó en realidad <b>9.6 L</b>. ¿Cuál es el residuo?¦Residuo = real − predicho = 9.6 − 9.05 = +0.55 L.
4¦Modelo de crecimiento bacteriano¦Se ajustaron tres modelos a un conteo de bacterias que se duplica cada hora. ¿Cuál debe usar el laboratorio?¦El modelo exponencial tiene el R² más alto y además coincide con cómo ocurre la duplicación. Un buen modelo también debe tener sentido.
@moneymelt
h¦Divide entre 1.06 una vez por cada año de inflación al 6%. Rendimiento real ≈ tasa de interés − inflación. Regla del 72: 72 ÷ tasa.
1¦Cinco años en un cajón¦Con una inflación del <b>6%</b> anual, guardas <b>$100,000</b> durante <b>5 años</b>. ¿Cuánto vale en dinero de hoy? (100,000 ÷ 1.06⁵)¦100,000 ÷ 1.3382 ≈ $74,726: perdió una cuarta parte de su poder.
2¦Diez años en un cajón¦Los mismos $100,000 y la misma inflación del 6%, pero <b>10 años</b>. ¿Valor real?¦100,000 ÷ 1.06¹⁰ ≈ $55,839.
3¦Cuenta de ahorros¦Con una inflación del <b>6%</b>, el banco paga <b>7%</b> de interés. ¿Cuál es aproximadamente tu rendimiento <b>real</b> al año?¦≈ 7% − 6% = 1% al año.
4¦Regla del 72¦Con una inflación del <b>6%</b>, ¿en cuántos años aproximadamente se <b>duplican</b> los precios?¦72 ÷ 6 = 12 años.
@orderbook
h¦Una compra a mercado toma primero las ofertas de venta más baratas. Promedio = dinero total ÷ acciones totales. Movimiento del índice = peso × movimiento, sumando todo.
1¦Primera operación¦Las ofertas de compra son 99, 98, 97 y las de venta <b>100</b>, 101, 102. Alguien envía una orden a mercado por 20 acciones; hay 30 acciones a 100. ¿Cuál es el nuevo precio de la acción?¦La orden se cruza con la venta más baja, 100: ese es el nuevo precio.
2¦Orden grande¦Una orden a mercado por <b>50 acciones</b> encuentra <b>30 acciones a $100</b> y <b>40 acciones a $101</b>. ¿Qué precio promedio paga el comprador?¦30 × 100 + 20 × 101 = 5,020 ÷ 50 = $100.40.
3¦Relación P/E¦Una empresa gana <b>$5 por acción</b> al año y la acción vale <b>$100</b>. ¿Cuál es la relación P/E?¦100 ÷ 5 = 20: los compradores pagan 20 años de las ganancias actuales.
4¦Índice de dos acciones¦Un índice tiene una empresa grande (peso <b>90%</b>) y una pequeña (<b>10%</b>). La grande sube <b>10%</b> y la pequeña cae <b>20%</b>. ¿Cuánto se mueve el índice (%)?¦0.9 × 10 + 0.1 × (−20) = 9 − 2 = +7%. Manda la empresa grande.
@bonds
h¦Cupón = tasa × 1,000. Rendimiento corriente = cupón ÷ precio. Si los bonos nuevos pagan más, los viejos deben abaratarse.
1¦El cupón¦Un bono tiene valor nominal de <b>$1,000</b> y cupón del <b>5%</b>. ¿Cuánto paga al año?¦5% de 1,000 = $50 al año.
2¦Precio más bajo¦El precio del bono baja a <b>$950</b>. ¿Cuál es su rendimiento corriente (cupón ÷ precio)?¦50 ÷ 950 = 5.26%: más que el cupón del 5%.
3¦Suben las tasas¦Los bonos nuevos ahora pagan <b>7%</b>. ¿Qué precio hace que nuestro cupón de $50 rinda 7%?¦50 ÷ 0.07 ≈ $714. Nadie paga $1,000 por un bono al 5% si puede obtener 7%.
4¦El balancín¦Las tasas de interés de la economía <b>suben</b>. ¿Qué pasa con el precio de los bonos existentes?¦Los bonos existentes pagan menos que los nuevos, así que sus precios caen hasta igualar el rendimiento.
@tapgo
h¦Luhn: desde la derecha duplica un dígito sí y otro no, suma los dígitos y busca un múltiplo de 10. El emisor es tu banco; el adquirente es el banco de la tienda.
1¦Dígito de control de Luhn¦El número <b>7992 7398 71?</b> necesita un último dígito de control para pasar la prueba de Luhn. ¿Qué dígito?¦La suma de Luhn de los primeros 10 dígitos es 67; 67 + 3 = 70, múltiplo de 10.
2¦Primera parada¦Acercas la tarjeta. ¿A dónde envía <b>primero</b> el terminal el pago?¦El banco de la tienda (adquirente) lo recibe primero y luego lo pasa a la red de tarjetas.
3¦¿Quién dice que sí?¦¿Quién <b>aprueba o rechaza</b> finalmente el pago?¦Tu propio banco (emisor) revisa el saldo y las señales de fraude y responde.
4¦Billetes del cajero¦Un cajero tiene billetes de <b>$50, $20 y $10</b>. ¿Cuál es la <b>menor cantidad de billetes</b> para entregar <b>$180</b>?¦3 × $50 + 1 × $20 + 1 × $10 = $180 en 5 billetes.
@loans
h¦r = 0.12 ÷ 12 = 0.01. Usa la fórmula de la cuota. Interés total = cuota × meses − préstamo. Interés de la tarjeta = 2% del saldo al mes.
1¦Cuota mensual¦Un préstamo de <b>$10,000</b> al <b>12% anual</b>, a pagar mes a mes en <b>12 meses</b>. ¿Cuál es la cuota mensual? (r = 0.01, n = 12)¦10,000 × 0.01 × 1.1268 ÷ 0.1268 ≈ $888.49.
2¦Interés total¦Doce cuotas de <b>$888.49</b>. ¿Cuánto interés pagaste en total?¦12 × 888.49 − 10,000 ≈ $662.
3¦Un mes de tarjeta de crédito¦Dejas un saldo de <b>$10,000</b> en una tarjeta al <b>24% anual</b>. ¿Cuánto interés se suma el primer mes?¦24% ÷ 12 = 2% al mes → $200. Si solo pagas el mínimo de $250, el saldo baja solo $50.
4¦Día de desplome¦Los movimientos diarios del mercado tienen media <b>0%</b> y desviación estándar <b>1%</b>. ¿A cuántas desviaciones estándar de lo normal está un día de <b>−3%</b>?¦z = (−3 − 0) ÷ 1 = −3: un día de 3 sigmas, poco frecuente.
@mixmaster
h¦Suma los números de la proporción, divide el volumen total entre esa suma y multiplica por cada parte. Sacos: redondea siempre hacia arriba.
1¦Mezcla para la losa¦La losa necesita <b>7 m³</b> de mezcla seca en proporción <b>1 : 2 : 4</b>. ¿Cuánto cemento (m³)?¦1 + 2 + 4 = 7 partes → 1 parte = 1 m³ de cemento.
2¦Pedido de sacos¦Ese 1 m³ de cemento pesa unos <b>1,440 kg</b>. ¿Cuántos <b>sacos de 50 kg</b> hacen falta?¦1,440 ÷ 50 = 28.8 → 29 sacos.
3¦Losa grande¦Un estacionamiento necesita <b>21 m³</b> de la misma mezcla 1 : 2 : 4. ¿Cuánta <b>arena</b>?¦21 ÷ 7 = 3 m³ por parte → arena = 2 × 3 = 6 m³.
4¦Relación agua–cemento¦Para que sea resistente, la relación agua–cemento debe ser <b>0.5</b>. ¿Cuánta agua (kg) para <b>300 kg</b> de cemento?¦0.5 × 300 = 150 kg. Más agua = concreto más débil.
@tunnel
h¦P = 2,400 × 10 × h. Presión atmosférica ≈ 101 kPa. Volumen = área × longitud. Pendiente = desnivel ÷ longitud × 100.
1¦Presión de la montaña¦Sobre el túnel hay <b>90 m</b> de roca (densidad 2,400 kg/m³). ¿Cuál es la presión hacia abajo en <b>kPa</b>? (g = 10)¦2,400 × 10 × 90 = 2,160,000 Pa = 2,160 kPa.
2¦¿Cuántas atmósferas?¦La presión atmosférica es de unos <b>101 kPa</b>. ¿Cuántas veces mayor es 2,160 kPa?¦2,160 ÷ 101 ≈ 21 atmósferas.
3¦Roca por retirar¦El túnel tiene una sección de <b>79.3 m²</b> y <b>800 m</b> de largo. ¿Cuántos m³ de roca hay que excavar?¦79.3 × 800 = 63,440 m³.
4¦Pendiente de drenaje¦Para que el agua salga, el suelo baja <b>4 m</b> a lo largo de los <b>800 m</b> del túnel. ¿Cuál es la pendiente (%)?¦4 ÷ 800 × 100 = 0.5%.
5¦Metro bajo el río¦Un túnel de metro está <b>20 m</b> bajo la superficie del río. ¿Qué presión de agua debe resistir su pared (kPa)? (agua ρ = 1,000)¦1,000 × 10 × 20 = 200,000 Pa = 200 kPa.
@bridge
h¦Reparte la carga entre los cables. Multiplica por el factor de seguridad. Cuerdas y cables solo pueden tirar; torres y pilares empujan.
1¦Reparte el tablero¦Un tramo del tablero pesa <b>200 toneladas</b> y cuelga de <b>2 cables principales</b>. ¿Cuántas toneladas soporta cada cable?¦200 ÷ 2 = 100 toneladas cada uno.
2¦Factor de seguridad¦Los ingenieros diseñan cada cable para <b>3 veces</b> la carga normal. ¿Para qué carga debe construirse cada cable?¦100 × 3 = 300 toneladas por cable.
3¦¿Quién está comprimido?¦¿Qué parte de un puente colgante trabaja a <b>compresión</b>?¦Los cables empujan las torres hacia abajo: compresión. Los cables y los tirantes trabajan a tracción.
4¦Elige el puente¦Hay que cruzar un estrecho de <b>1,500 m</b> de ancho sin pilares en el canal. ¿Qué tipo de puente?¦Solo los puentes colgantes cubren luces de más de 1,000 m.
@hydraulic
h¦Presión = fuerza ÷ área. La misma presión actúa sobre el pistón grande. Razón de fuerzas = razón de áreas = (razón de radios)².
1¦Presión en el aceite¦Empujas un pistón pequeño de <b>0.01 m²</b> con <b>100 N</b>. ¿Cuál es la presión en el líquido (Pa)?¦100 ÷ 0.01 = 10,000 Pa.
2¦El pistón grande¦Esos 10,000 Pa actúan sobre un pistón grande de <b>0.5 m²</b>. ¿Con qué fuerza levanta (N)?¦10,000 × 0.5 = 5,000 N: suficiente para una carga de 500 kg.
3¦Lo que se da a cambio¦La razón de áreas es 50 : 1. Para subir el pistón grande <b>0.2 m</b>, ¿cuánto debe moverse el pequeño (m)?¦0.2 × 50 = 10 m: fuerte, pero lento.
4¦Pistones circulares¦Los pistones de un gato de auto tienen radios de <b>2 cm</b> y <b>20 cm</b>. ¿Por cuánto se multiplica la fuerza?¦Área ∝ r²: (20 ÷ 2)² = 100 veces.
@highrise
h¦1 tonelada pesa 10,000 N (g = 10). Presión = fuerza ÷ área. Área necesaria = fuerza ÷ presión permitida.
1¦Apila los pisos¦Cada piso pesa <b>1,000 toneladas</b> y hay <b>40 pisos</b>. ¿Peso total en <b>meganewtons</b> (MN)? (g = 10)¦40,000 t × 1,000 kg × 10 = 400,000,000 N = 400 MN.
2¦Presión sobre el suelo¦La cimentación tiene <b>2,000 m²</b>. ¿Qué presión ejerce el edificio sobre el suelo (kPa)?¦400,000,000 ÷ 2,000 = 200,000 Pa = 200 kPa.
3¦Ensancha la base¦El suelo solo soporta con seguridad <b>150 kPa</b>. ¿Qué área de cimentación hace falta (m²)?¦400,000,000 ÷ 150,000 ≈ 2,667 m².
4¦Factor de seguridad¦Los ingenieros usan un <b>factor de seguridad de 2</b> para el suelo (solo 75 kPa). ¿Qué área hace falta ahora (m²)?¦400,000,000 ÷ 75,000 ≈ 5,333 m², o pilotes profundos hasta la roca firme.
@sandchip
h¦Para una oblea de 300 mm, r = 150 mm. Divide las áreas. Multiplica por el rendimiento. Costo del chip = costo de la oblea ÷ chips buenos.
1¦Área de la oblea¦Una oblea tiene <b>300 mm</b> de diámetro. ¿Cuál es su área (mm²)?¦π × 150² ≈ 70,686 mm².
2¦¿Cuántos chips?¦Cada chip mide <b>100 mm²</b>. Sin contar la pérdida del borde, ¿cuántos caben aproximadamente en la oblea?¦70,686 ÷ 100 ≈ 707 chips.
3¦Rendimiento¦Solo el <b>80%</b> de los 707 chips pasa las pruebas. ¿Cuántos chips buenos hay?¦0.8 × 707 ≈ 566.
4¦Costo del chip¦Una oblea terminada cuesta <b>$10,000</b>. ¿Cuánto cuesta cada chip bueno?¦10,000 ÷ 566 ≈ $17.70.
@euv
h¦Divide las longitudes de onda. Un cabello mide unos 70,000 nm de ancho. 50,000 veces por segundo → cada una dura 1 ÷ 50,000 s.
1¦Luz más fina¦La luz visible ronda los <b>500 nm</b>; la EUV, <b>13.5 nm</b>. ¿Cuántas veces más fina es la EUV?¦500 ÷ 13.5 ≈ 37 veces.
2¦Cabello vs transistor¦Un cabello humano mide unos <b>70,000 nm</b> de ancho. ¿Cuántos elementos de <b>3 nm</b> caben a lo ancho?¦70,000 ÷ 3 ≈ 23,300.
3¦Gotas de estaño¦El láser golpea <b>50,000</b> gotas de estaño por segundo. ¿Cuántos <b>microsegundos</b> hay entre golpes?¦1 ÷ 50,000 s = 20 µs.
@ssd
h¦Valores posicionales en binario: 8, 4, 2, 1. 1 GB = 2³⁰ ≈ 1.074 mil millones de bytes. Niveles = 2^bits.
1¦Lee el binario¦Una fila de memoria guarda el binario <b>1011</b>. ¿Qué número es?¦8 + 0 + 2 + 1 = 11.
2¦Capacidad real¦Un SSD de «512 GB» tiene 512 × 2³⁰ bytes. ¿Cuántos <b>miles de millones</b> de bytes son?¦512 × 1,073,741,824 ≈ 549.8 mil millones de bytes.
3¦Carrera de discos¦100 peticiones de archivos: el disco duro tarda <b>10 ms</b> en cada una y el SSD <b>0.1 ms</b>. ¿Cuántas veces más rápido es el SSD?¦1 s vs 0.01 s → 100 veces.
4¦Tres bits por celda¦Una celda TLC guarda <b>3 bits</b>. ¿Cuántos niveles de carga distintos debe distinguir?¦2³ = 8 niveles.
@drone
h¦Peso = masa × 10. Reparte entre los 4 motores. Para acelerar hacia arriba suma m × a al peso.
1¦Vuelo estacionario¦Un dron de <b>1 kg</b> está quieto en el aire. ¿Cuál es el empuje total de los motores (N)? (g = 10)¦mg = 1 × 10 = 10 N.
2¦Reparte la carga¦Tiene <b>4 motores</b>. ¿Cuánto empuja cada uno en vuelo estacionario (N)?¦10 ÷ 4 = 2.5 N cada uno.
3¦Carga de reparto¦Un dron de <b>2 kg</b> levanta un paquete de <b>1 kg</b>. ¿Empuje por motor para mantenerse (N)?¦3 kg × 10 = 30 N ÷ 4 = 7.5 N.
4¦Ascenso¦Un dron de <b>1 kg</b> debe subir con aceleración <b>2 m/s²</b>. ¿Empuje total (N)?¦m(g + a) = 1 × (10 + 2) = 12 N.
@lidar
h¦1 ns = 10⁻⁹ s. Distancia = 3 × 10⁸ × t ÷ 2. Si la velocidad se duplica, la distancia de frenado se cuadruplica.
1¦Eco del lidar¦Un pulso regresa después de <b>200 nanosegundos</b>. ¿A qué distancia está el objeto (m)?¦3 × 10⁸ × 200 × 10⁻⁹ ÷ 2 = 30 m.
2¦Eco lejano¦Otro eco tarda <b>1 microsegundo</b>. ¿Distancia (m)?¦3 × 10⁸ × 10⁻⁶ ÷ 2 = 150 m.
3¦Velocidad al cuadrado¦A <b>30 km/h</b> un auto frena en <b>5 m</b>. ¿Cuál es la distancia de frenado a <b>60 km/h</b> (m)?¦Doble velocidad → 2² = 4 veces la distancia: 20 m.
4¦Tiempo de reacción¦A <b>25 m/s</b>, la computadora reacciona en <b>0.1 s</b> y una persona en <b>1.5 s</b>. ¿Cuántos metros más avanza la persona antes de frenar?¦25 × (1.5 − 0.1) = 35 m.
@mri
h¦Multiplica el campo (teslas) por 42.58 para obtener MHz. El imán está siempre encendido; un objeto de hierro se vuelve un proyectil.
1¦¿Qué tan fuerte?¦Un imán de resonancia médica tiene <b>1.5 T</b>; el campo de la Tierra es de unos <b>0.00005 T</b>. ¿Cuántas veces más fuerte es el de la resonancia?¦1.5 ÷ 0.00005 = 30,000 veces.
2¦Sintoniza la radio¦A <b>1.5 T</b>, ¿a qué radiofrecuencia resuena el hidrógeno (MHz)?¦42.58 × 1.5 = 63.87 MHz.
3¦Escáner más potente¦Un escáner de investigación trabaja a <b>3 T</b>. ¿Cuál es ahora la frecuencia (MHz)?¦Doble campo, doble frecuencia: 127.74 MHz.
4¦Control de seguridad¦El imán está <b>siempre encendido</b>. ¿Qué objeto <b>nunca</b> debe entrar en la sala del escáner?¦Un cilindro de oxígeno de acero vuela hacia el imán a una velocidad mortal. El plástico, el papel y el algodón son seguros.
@ecg
h¦lpm = 60 ÷ intervalo en segundos. En reposo lo normal es 60–100.
1¦Tira normal¦Hay <b>0.8 s</b> entre picos. ¿Frecuencia cardíaca?¦60 ÷ 0.8 = 75 lpm.
2¦Tira rápida¦Ahora hay <b>0.5 s</b> entre picos. ¿Frecuencia cardíaca?¦60 ÷ 0.5 = 120 lpm.
3¦Decide¦El paciente está en reposo con <b>120 lpm</b>. ¿Qué es?¦Más de 100 en reposo es demasiado rápido (taquicardia): avisa al médico.
4¦Tira de seis segundos¦Una tira de 6 segundos muestra <b>8 latidos</b>. Estima la frecuencia cardíaca.¦8 × 10 = 80 lpm.
@bp
h¦Para pasar a pascales multiplica los mmHg por 133.3. De los dos números, toma la categoría más alta.
1¦En pascales¦Convierte una presión sistólica de <b>120 mmHg</b> a <b>kPa</b>.¦120 × 133.3 = 15,996 Pa ≈ 16.0 kPa.
2¦Categoría de 135/85¦La lectura es <b>135/85 mmHg</b>. ¿Qué categoría?¦130–139 o 80–89 → hipertensión etapa 1.
3¦Categoría de 125/78¦La lectura es <b>125/78 mmHg</b>. ¿Qué categoría?¦Sistólica 120–129 y diastólica menor de 80 → elevada.
4¦Presión media¦Estima la presión arterial media para <b>120/80</b> (mmHg).¦80 + (120 − 80) ÷ 3 ≈ 93.3 mmHg.
@eyepower
h¦Potencia = 1 ÷ f (en metros). Negativa = divergente. En lentes juntas, suma las potencias.
1¦Lente para miopía¦Una lente tiene distancia focal <b>−0.5 m</b>. ¿Cuál es su potencia (D)?¦1 ÷ (−0.5) = −2.0 D.
2¦Anteojos de lectura¦Una lente de lectura tiene distancia focal <b>+0.4 m</b>. ¿Potencia?¦1 ÷ 0.4 = +2.5 D.
3¦¿Qué lente?¦El ojo enfoca los objetos lejanos <b>delante</b> de la retina (miopía). ¿Qué lente lo corrige?¦Una lente divergente abre la luz para que enfoque más atrás, sobre la retina.
4¦Lentes combinadas¦Se colocan juntas lentes de <b>+2.0 D</b> y <b>−0.5 D</b>. ¿Potencia total?¦2.0 + (−0.5) = +1.5 D.
@pacemaker
h¦Intervalo = 60 ÷ lpm. Horas = Ah ÷ A; años = horas ÷ 8,760. El umbral debe quedar entre el ruido y la señal.
1¦Ajusta el temporizador¦El marcapasos está ajustado a <b>50 lpm</b>. ¿Cuánto espera un latido natural antes de enviar un pulso (s)?¦60 ÷ 50 = 1.2 s.
2¦Duración de la batería¦Consume <b>10 µA</b> de una batería de <b>1 Ah</b>. ¿Cuántos <b>años</b> dura?¦1 ÷ 0.00001 = 100,000 h ÷ 8,760 ≈ 11.4 años.
3¦Umbral del sensor del pie¦En el sensor de un pie protésico el ruido llega hasta <b>0.2 V</b> y los pasos reales aparecen a <b>0.8 V</b>. Fija un umbral que ignore el ruido y detecte cada paso.¦Sirve cualquier valor entre 0.2 y 0.8 V; los ingenieros eligen el punto medio.
4¦Carga en la rodilla¦Un peso corporal de <b>700 N</b> actúa a <b>0.05 m</b> de la articulación de la rodilla. ¿Qué torque debe resistir la articulación (N·m)?¦700 × 0.05 = 35 N·m.
@audio
h¦T = 1/f (×1000 para ms). λ = 343 ÷ f. Nyquist: el doble de la frecuencia más alta. Alias = frecuencia de muestreo − f.
1¦Periodo del la central¦El la central es de <b>440 Hz</b>. ¿Cuántos <b>milisegundos</b> dura una onda?¦1 ÷ 440 = 0.00227 s = 2.27 ms.
2¦Longitud de onda¦¿Cuál es la longitud de onda de 440 Hz en el aire (m)?¦343 ÷ 440 ≈ 0.78 m.
3¦Muestreo suficiente¦Para grabar bien un platillo de <b>15,000 Hz</b>, ¿por encima de qué valor debe estar la frecuencia de muestreo (Hz)?¦Nyquist: 2 × 15,000 = 30,000 Hz.
4¦Aliasing¦Ese tono de 15,000 Hz se muestreó a solo <b>20,000 Hz</b>. ¿Qué tono falso se oye (Hz)?¦20,000 − 15,000 = 5,000 Hz: una nota totalmente equivocada.
@laser
h¦Distancia = 300,000,000 × tiempo ÷ 2. Compara dividiendo las longitudes de onda.
1¦Telémetro¦Un pulso láser regresa de un reflector después de <b>2 microsegundos</b>. ¿A qué distancia está (m)?¦3 × 10⁸ × 2 × 10⁻⁶ ÷ 2 = 300 m.
2¦Blu-ray vs DVD¦Los láseres de DVD son de <b>650 nm</b> y los de Blu-ray de <b>405 nm</b>. ¿Cuántas veces menor es la longitud de onda del Blu-ray?¦650 ÷ 405 ≈ 1.60: punto más pequeño, más datos en el disco.
3¦Láser a la Luna¦Un pulso láser enviado a los espejos de la Luna regresa después de <b>2.56 s</b>. ¿A qué distancia está la Luna (km)?¦300,000 km/s × 2.56 ÷ 2 = 384,000 km.
@monitor
h¦Multiplica ancho × alto. Tiempo de fotograma (ms) = 1000 ÷ Hz.
1¦Full HD¦¿Cuántos <b>millones</b> de píxeles tiene un monitor de <b>1920 × 1080</b>?¦1920 × 1080 = 2,073,600 ≈ 2.07 millones.
2¦Lucecitas¦Cada píxel tiene 3 subpíxeles. ¿Cuántos <b>millones</b> de subpíxeles hay?¦3 × 2,073,600 ≈ 6.22 millones.
3¦60 Hz¦A <b>60 Hz</b>, ¿cuánto dura cada fotograma (ms)?¦1000 ÷ 60 ≈ 16.7 ms.
4¦144 Hz¦¿Tiempo de fotograma a <b>144 Hz</b> (ms)?¦1000 ÷ 144 ≈ 6.9 ms: por eso los juegos rápidos se ven fluidos.
@surround
h¦Retraso (ms) = distancia ÷ 343 × 1000. Si la distancia se duplica, la intensidad baja a la cuarta parte.
1¦Retraso del altavoz trasero¦Un altavoz trasero está a <b>3.43 m</b> del oyente. ¿Con cuánto retraso llega su sonido (ms)?¦3.43 ÷ 343 = 0.01 s = 10 ms.
2¦Cuenta los canales¦¿Cuántos altavoces hay en un sistema <b>7.1</b> (con el subwoofer)?¦7 principales + 1 subwoofer = 8.
3¦Fondo de la sala¦Un altavoz está a <b>6.86 m</b>. ¿Retraso (ms)?¦6.86 ÷ 343 = 20 ms.
4¦El doble de lejos¦Te alejas al doble de distancia del altavoz. ¿Qué fracción de la intensidad del sonido llega?¦Inverso del cuadrado: (1/2)² = 1/4.
@voicesync
h¦Pulso = 60 ÷ BPM. Muestras = 48,000 × segundos. Desfase = porcentaje × duración.
1¦Intervalo del pulso¦Una canción va a <b>120 BPM</b>. ¿Cuántos segundos hay entre pulsos?¦60 ÷ 120 = 0.5 s.
2¦Voz atrasada¦A <b>48,000</b> muestras/s, la voz empieza <b>0.12 s</b> tarde. ¿Cuántas muestras hay que desplazar?¦48,000 × 0.12 = 5,760 muestras.
3¦Desfase del tempo¦La cantante va un <b>2%</b> más lenta en un estribillo de <b>30 s</b>. ¿Cuántos segundos de retraso lleva al final?¦2% de 30 s = 0.6 s.
4¦Nota baja¦Una nota se cantó a <b>415.3 Hz</b>, pero debe sonar un semitono más arriba. ¿Qué frecuencia hace falta (Hz)?¦415.3 × 1.0595 ≈ 440 Hz: la nota la.
@orbit
h¦Suma 400 km al radio de la Tierra. Velocidad = circunferencia ÷ periodo. g disminuye como (R ÷ r)².
1¦Velocidad de la estación¦La EEI da una vuelta cada <b>93 minutos</b> con un radio de <b>6,771 km</b>. ¿Cuál es su velocidad (km/s)?¦2π × 6,771 ÷ 5,580 s ≈ 7.62 km/s.
2¦Gravedad allá arriba¦¿Cuánto vale <b>g</b> a 400 km de altura? (En la superficie g = 9.8, R = 6,371 km)¦9.8 × (6,371 ÷ 6,771)² ≈ 8.68 m/s²: cerca del 89% del valor en la superficie.
3¦Fórmula de la órbita¦Usa v = √(GM ÷ r) con GM = 3.986 × 10¹⁴ y r = 6.771 × 10⁶ m. ¿Velocidad orbital (km/s)?¦√(5.887 × 10⁷) ≈ 7,673 m/s ≈ 7.67 km/s.
@lifesupport
h¦Multiplica personas × días × tasa. 36 g de agua dan 32 g de oxígeno.
1¦Presupuesto de oxígeno¦Una tripulación de <b>4</b> en una misión de <b>30 días</b>. Sin reciclaje, ¿cuánto oxígeno (kg)?¦4 × 30 × 0.8 = 96 kg.
2¦CO₂ por retirar¦¿Cuánto CO₂ (kg) exhala esa tripulación?¦4 × 30 × 1 = 120 kg: los depuradores deben retirarlo todo.
3¦Enciende el reciclaje¦El reciclador aporta el <b>75%</b> del oxígeno. ¿Cuánto hay que enviar todavía (kg)?¦25% de 96 = 24 kg.
4¦Divide el agua¦¿Cuántos kg de oxígeno da la electrólisis de <b>9 kg</b> de agua?¦En el agua, 32/36 de la masa es oxígeno: 9 × 32 ÷ 36 = 8 kg.
@rocketeq
h¦90% de combustible significa que el cohete vacío es el 10% del lleno: razón 10. Δv = 3 × ln(razón) km/s.
1¦Razón de masas¦En el despegue, el <b>90% de la masa del cohete es combustible</b>. ¿Cuál es su razón de masas m₀ ÷ m_f?¦Lleno = 100%, vacío = 10% → razón 10.
2¦Velocidad ganada¦Con una velocidad de escape de <b>3 km/s</b> y razón de masas <b>10</b>, ¿cuánto Δv se obtiene (km/s)?¦3 × ln 10 ≈ 6.91 km/s.
3¦Llegar a la órbita¦La órbita requiere unos <b>9.4 km/s</b>. Con vₑ = 3 km/s, ¿qué razón de masas necesita una sola etapa?¦e^(9.4 ÷ 3) ≈ 22.9: 96% de combustible, demasiado para una etapa.
4¦Dos etapas¦Las dos etapas tienen razón de masas <b>4.79</b> (vₑ = 3 km/s). ¿Δv total (km/s)?¦2 × 3 × ln 4.79 ≈ 9.4 km/s: con etapas se llega a la órbita con razones fáciles.
@landing
h¦Reserva = porcentaje × combustible. Altura de encendido = v² ÷ (2 × desaceleración). Tiempo de encendido = v ÷ a.
1¦Reserva para aterrizar¦El propulsor lleva <b>400 t</b> de combustible y guarda el <b>10%</b> para aterrizar. ¿Cuántas toneladas?¦10% de 400 = 40 t.
2¦Costo en carga útil¦Desechable, el cohete sube <b>22,800 kg</b>; reutilizado, <b>17,400 kg</b>. ¿Qué porcentaje de carga se sacrifica?¦5,400 ÷ 22,800 ≈ 23.7%.
3¦Inicia el encendido¦El propulsor cae a <b>250 m/s</b> y el motor puede frenar a <b>25 m/s²</b>. ¿A qué altura debe empezar el encendido (m)?¦250² ÷ (2 × 25) = 1,250 m.
4¦Tiempo de encendido¦¿Cuánto dura ese encendido (s)?¦250 ÷ 25 = 10 s.
@coolrace
h¦kW × segundos = kJ. Calentamiento neto = carga − enfriamiento. Masa de agua = Q ÷ (4.2 × ΔT).
1¦Calor de una hora¦Una sala de servidores consume <b>500 kW</b> durante <b>1 hora</b>. ¿Cuánto calor se genera (MJ)?¦500 kW × 3,600 s = 1,800,000 kJ = 1,800 MJ.
2¦Enfriadores insuficientes¦Los enfriadores retiran solo <b>400 kW</b>. ¿A qué ritmo se calienta la sala (kW)?¦500 − 400 = 100 kW de calor sobrante: suena la alarma.
3¦Hierve agua¦¿Cuántos kg de agua pueden calentar esos 1,800 MJ de 20 °C a 100 °C?¦1,800,000 ÷ (4.2 × 80) ≈ 5,357 litros.
4¦Tamaño del enfriamiento¦¿Cuánto enfriamiento mantiene la sala exactamente a <b>22 °C</b> (kW)?¦El enfriamiento debe igualar la carga de 500 kW: calor que entra = calor que sale.
@powerchain
h¦Divide la carga entre cada eficiencia, una tras otra. Corriente = potencia ÷ voltaje.
1¦Suministro de la red¦Un bastidor necesita <b>10 kW</b>. El UPS tiene eficiencia del <b>95%</b> y el transformador del <b>98%</b>. ¿Cuánto debe suministrar la red (kW)?¦10 ÷ 0.95 ÷ 0.98 ≈ 10.74 kW.
2¦¿A dónde se fue?¦¿Cuántos kW se perdieron como calor en el camino?¦10.74 − 10 = 0.74 kW.
3¦La corriente¦El bastidor de 10 kW funciona a <b>230 V</b>. ¿Cuánta corriente (A)?¦I = P ÷ V = 10,000 ÷ 230 ≈ 43.5 A.
4¦Eficiencia de la cadena¦¿Cuál es la eficiencia total del UPS (95%) y el transformador (98%) juntos (%)?¦0.95 × 0.98 = 0.931 → 93.1%.
@parallel
h¦Multiplica las probabilidades de fallo. Tiempo de caída = (1 − disponibilidad) × minutos del año. Resistencias iguales en paralelo: R ÷ n.
1¦Dos generadores¦En un apagón, cada generador falla el <b>5%</b> de las veces. Con dos en paralelo, ¿cuál es la probabilidad de que fallen los dos (%)?¦0.05 × 0.05 = 0.0025 = 0.25%: veinte veces más seguro.
2¦Tres generadores¦Tres en paralelo: ¿probabilidad de que fallen todos (%)?¦0.05³ = 0.000125 = 0.0125%.
3¦Cinco nueves¦«Cinco nueves» significa <b>99.999%</b> de disponibilidad. ¿Cuántos minutos de caída al año?¦0.00001 × 525,600 ≈ 5.26 minutos al año.
4¦Circuito en paralelo¦Dos calefactores de <b>20 Ω</b> están conectados en paralelo. ¿Cuál es la resistencia total (Ω)?¦1/R = 1/20 + 1/20 → R = 10 Ω. Si uno falla, el otro sigue funcionando.
@voltwatch
h¦5% de 230 = 11.5. R = V ÷ I. Fuera del rango → alarma.
1¦Rango seguro¦El suministro debe estar dentro de <b>230 V ± 5%</b>. ¿Cuál es el límite superior (V)?¦230 × 1.05 = 241.5 V.
2¦Resistencia sana¦A 230 V la carga consume <b>10 A</b>. ¿Cuál es su resistencia (Ω)?¦230 ÷ 10 = 23 Ω.
3¦Se está desviando¦Más tarde el sensor marca <b>245 V</b> y <b>12 A</b>. ¿Resistencia ahora (Ω)?¦245 ÷ 12 ≈ 20.4 Ω: la resistencia bajó; se está formando una falla.
4¦¿Dar la alarma?¦245 V frente al límite de 241.5 V. ¿Qué haces?¦Está fuera del rango y sigue subiendo: alarma ya; arréglalo antes de que salte el interruptor.
@solarangle
h¦kWh = kW × horas. Panel inclinado: multiplica por cos θ o por el porcentaje captado.
1¦Un buen día¦Un panel de <b>400 W</b> recibe <b>5 horas de sol pico</b> de frente. ¿Energía de un día (kWh)?¦0.4 kW × 5 h = 2 kWh.
2¦Mala inclinación¦Mal inclinado, capta solo el <b>70%</b>. ¿Energía por día (kWh)?¦2 × 0.7 = 1.4 kWh.
3¦Pérdida anual¦¿Cuántos kWh se pierden en <b>un año</b> por esa mala inclinación?¦0.6 × 365 = 219 kWh.
4¦Ley del coseno¦El sol está <b>30°</b> fuera de la dirección frontal. ¿Qué porcentaje de la potencia total da el panel?¦cos 30° = 0.866 → 86.6%.
@windcube
h¦Halla la razón de velocidades y elévala al cubo.
1¦Viento al doble¦A 6 m/s una turbina da <b>100 kW</b>. ¿Cuánto da a <b>12 m/s</b> (kW)?¦2³ = 8 → 800 kW.
2¦Viento a la mitad¦¿Y a <b>3 m/s</b> (kW)?¦(1/2)³ = 1/8 → 12.5 kW.
3¦Viento fuerte¦¿Y a <b>9 m/s</b> (kW)?¦1.5³ = 3.375 → 337.5 kW.
@gridbalance
h¦Resta para hallar el déficit. GWh = GW × horas.
1¦Subida de la tarde¦Al caer la energía solar, la demanda sube de <b>30 GW</b> a <b>38 GW</b>. ¿Cuántos GW extra hacen falta?¦38 − 30 = 8 GW.
2¦Cubre el déficit¦El gas aporta <b>5 GW</b> y la hidroeléctrica <b>2 GW</b>. ¿Cuánto deben aportar las baterías (GW)?¦8 − 5 − 2 = 1 GW.
3¦Tamaño de la batería¦La demanda pico dura <b>4 horas</b>. ¿Cuánta energía de batería hace falta (GWh)?¦1 GW × 4 h = 4 GWh.
@cleanwater
h¦Cuenta los pasos de pH y eleva 10 a esa potencia.
1¦Lago ácido¦¿Cuántas veces más ácida es el agua de <b>pH 4</b> que la de <b>pH 7</b>?¦3 pasos → 10³ = 1,000 veces.
2¦Dos pasos¦¿Cuántas veces más ácido es un pH 6 que un pH 8?¦10² = 100 veces.
3¦¿Se puede beber?¦Tres tanques tienen pH <b>5.8</b>, <b>7.2</b> y <b>9.1</b>. ¿Cuál está en el rango seguro de 6.5–8.5?¦7.2 está dentro del rango; 5.8 es demasiado ácido y 9.1 demasiado básico.
@carbon
h¦Multiplica cada actividad por su factor y suma.
1¦Electricidad¦Una familia usa <b>300 kWh</b> al mes, a <b>0.7 kg de CO₂ por kWh</b>. ¿Huella (kg)?¦300 × 0.7 = 210 kg.
2¦Viajes en auto¦Conducen <b>1,000 km</b> a <b>0.20 kg por km</b>. ¿Huella (kg)?¦1,000 × 0.20 = 200 kg.
3¦El mes completo¦Suma <b>40 kg</b> por cocinar con gas. ¿Total del mes (kg)?¦210 + 200 + 40 = 450 kg.
4¦Solar en el techo¦La energía solar reemplaza <b>100 kWh</b> de esa electricidad. ¿Qué porcentaje baja la huella mensual?¦70 ÷ 450 ≈ 15.6%.
@solarfarm
h¦MW × horas = MWh. 1 MWh = 1,000 kWh.
1¦Día soleado¦Una planta de <b>10 MW</b> recibe <b>5 horas de sol pico</b>. ¿Energía (MWh)?¦10 × 5 = 50 MWh.
2¦Energía para hogares¦Cada hogar usa <b>10 kWh</b> al día. ¿Para cuántos hogares alcanzan 50 MWh?¦50,000 kWh ÷ 10 = 5,000 hogares.
3¦Día nublado¦En un día nublado la producción es del <b>40%</b>. ¿Energía (MWh)?¦0.4 × 50 = 20 MWh: el resto deben cubrirlo el viento y las baterías.
@battery
h¦5,000 mAh = 5 Ah. Wh = Ah × V. Horas = Wh ÷ W.
1¦Energía almacenada¦¿Cuántos Wh guarda una batería de <b>5,000 mAh</b> a <b>3.7 V</b>?¦5 Ah × 3.7 V = 18.5 Wh.
2¦Jugando¦Jugar consume <b>5 W</b>. ¿Cuántas horas dura?¦18.5 ÷ 5 = 3.7 h.
3¦Leyendo¦Leer consume <b>1 W</b>. ¿Horas?¦18.5 ÷ 1 = 18.5 h.
@wifi
h¦Divide 1 entre el cuadrado de la razón de distancias.
1¦El doble de lejos¦Te alejas al doble de distancia del router. ¿Qué fracción de la señal queda?¦1 ÷ 2² = 0.25.
2¦El triple de lejos¦¿Y al triple de distancia?¦1 ÷ 3² ≈ 0.11.
3¦Habitación de la esquina¦El dormitorio está detrás de <b>dos paredes de ladrillo</b>. ¿Qué banda debe usar?¦2.4 GHz atraviesa mejor las paredes; 5 GHz es más rápida, pero se debilita antes.
@camera
h¦La luz varía como 1/(número f)². Para los pasos, cuenta las duplicaciones.
1¦Cierra el diafragma¦Al pasar de <b>f/2.8</b> a <b>f/5.6</b>, ¿qué fracción de la luz entra?¦(2.8 ÷ 5.6)² = 0.25.
2¦Compensa¦Para mantener la exposición, ¿cuántas veces más tiempo debe estar abierto el obturador?¦1 ÷ 0.25 = 4 veces.
3¦Pasos de ISO¦¿Cuántos pasos hay al subir el ISO de <b>100 a 800</b>?¦100 → 200 → 400 → 800: tres duplicaciones.
@gps
h¦Distancia = 300,000,000 × tiempo. Los satélites GPS están a unos 20,200 km de altura.
1¦Error diminuto¦¿Qué error de distancia produce un error de reloj de <b>1 microsegundo</b> (m)?¦3 × 10⁸ × 10⁻⁶ = 300 m.
2¦Viaje de la señal¦Un satélite está a <b>20,200 km</b>. ¿Cuánto tarda su señal (milisegundos)?¦20,200 ÷ 300,000 = 0.0673 s = 67.3 ms.
3¦¿Cuántos satélites?¦¿Cuántos satélites necesita un teléfono para la posición <b>y</b> la corrección del reloj?¦Tres para x, y, z; uno más para el tiempo.
@irrigation
h¦1 hectárea = 10,000 m². Divide entre la eficiencia.
1¦Necesidad del campo¦Un campo de <b>1 hectárea</b> necesita <b>5 mm</b> de agua. ¿Cuántos litros?¦5 × 10,000 = 50,000 L.
2¦Riego por inundación¦El riego por inundación tiene una eficiencia del <b>50%</b>. ¿Cuántos litros hay que bombear?¦50,000 ÷ 0.5 = 100,000 L.
3¦Riego por goteo¦El riego por goteo tiene una eficiencia del <b>90%</b>. ¿Cuántos litros hay que bombear?¦50,000 ÷ 0.9 ≈ 55,600 L: se ahorra casi la mitad del agua.
@greenhouse
h¦Multiplica la pérdida por grado por la diferencia de temperatura.
1¦Mediodía¦Dentro hay <b>30 °C</b>; los tomates necesitan 22–26 °C. ¿Qué haces?¦Abre las ventilas para sacar el calor (y da sombra).
2¦Noche fría¦Afuera hay <b>6 °C</b>, el objetivo es <b>22 °C</b> y el vidrio pierde <b>0.5 kW por °C</b>. ¿Potencia del calefactor (kW)?¦0.5 × 16 = 8 kW.
3¦Energía de la noche¦¿Cuántos kWh se gastan si ese calefactor funciona <b>10 horas</b>?¦8 × 10 = 80 kWh.
@soil
h¦Multiplica la dosis por las hectáreas. La cal neutraliza el ácido.
1¦Dosis para el campo¦Según el análisis, un campo de <b>12 hectáreas</b> necesita <b>40 kg de N por hectárea</b>. ¿Nitrógeno total (kg)?¦40 × 12 = 480 kg.
2¦Ahorro¦La recomendación general es <b>800 kg</b>. ¿Cuánto se ahorra (kg)?¦800 − 480 = 320 kg que no se desperdician.
3¦Suelo ácido¦El campo tiene <b>pH 5.2</b>: demasiado ácido para el trigo. ¿Qué añades?¦La cal (carbonato de calcio) neutraliza el ácido y sube el pH.
@fresh
h¦Cuenta los pasos de 10 °C y duplica por cada uno.
1¦Fuera del refrigerador¦Comparado con <b>10 °C</b>, ¿cuántas veces más rápido se echa a perder la comida a <b>30 °C</b>?¦2 pasos de 10 °C → 2² = 4 veces.
2¦Auto caliente¦¿Y a <b>40 °C</b> comparado con 10 °C?¦3 pasos → 2³ = 8 veces.
3¦Encurtidos¦¿Cómo conserva los alimentos principalmente el encurtido?¦El ácido del vinagre (pH bajo) frena el crecimiento de la mayoría de las bacterias.
@harvest
h¦Divide la cosecha entre las hectáreas; para +20% multiplica por 1.2.
1¦Este año¦Un campo de <b>8 hectáreas</b> dio <b>28 toneladas</b> de trigo. ¿Rendimiento (t/ha)?¦28 ÷ 8 = 3.5 t/ha.
2¦Mejor cultivo¦Un mejor riego sube el rendimiento un <b>20%</b>. ¿Nuevo rendimiento (t/ha)?¦3.5 × 1.2 = 4.2 t/ha.
3¦Grano extra¦¿Cuántas toneladas más salen de las mismas 8 hectáreas?¦(4.2 − 3.5) × 8 = 5.6 t.
@npk
h¦El porcentaje de 50 kg da los kg por saco. Divide lo que necesitas entre eso.
1¦Lee el saco¦¿Cuántos kg de nitrógeno hay en un saco de <b>50 kg</b> del tipo <b>10-26-26</b>?¦10% de 50 = 5 kg.
2¦Sacos por hectárea¦El campo necesita <b>40 kg de N por hectárea</b>. ¿Cuántos sacos por hectárea?¦40 ÷ 5 = 8 sacos.
3¦Demasiado fósforo¦¿Cuántos kg de fósforo (como P₂O₅) aportan además esos 8 sacos?¦8 × 13 = 104 kg: mucho más de lo necesario.
4¦Usa urea¦La urea tiene <b>46% de N</b>. ¿Cuántos kg de urea dan 40 kg de nitrógeno?¦40 ÷ 0.46 ≈ 87 kg: sin fósforo de sobra.
@kick
h¦sin 90° = 1, sin 60° = 0.866, sin²45° = 0.5.
1¦El mejor ángulo¦Patea a <b>20 m/s</b> con <b>45°</b>. ¿Alcance (m)?¦400 × 1 ÷ 10 = 40 m.
2¦Ángulo bajo¦La misma velocidad a <b>30°</b>. ¿Alcance (m)?¦400 × sin 60° ÷ 10 ≈ 34.6 m.
3¦Altura máxima¦¿Qué altura alcanza el tiro a 45° (m)?¦400 × 0.5 ÷ 20 = 10 m.
@altitude
h¦El aire tiene 21% de oxígeno. Multiplica por la presión.
1¦Aire delgado¦A 2,500 m la presión es el <b>74%</b> de la del nivel del mar. ¿Cuánto oxígeno menos hay en cada respiración (%)?¦100 − 74 = 26% menos.
2¦Presión de oxígeno¦El aire al nivel del mar está a <b>101 kPa</b> y tiene 21% de oxígeno. ¿Cuál es la presión de oxígeno a 2,500 m (kPa)?¦0.21 × 101 × 0.74 ≈ 15.7 kPa.
3¦Ventana de competencia¦Hacen falta <b>21 días</b> para adaptarse y el beneficio dura unos <b>14 días</b> tras regresar. Contando desde la llegada al campamento, ¿cuál es el último día para competir?¦21 + 14 = día 35.
@sprint
h¦a = cambio de velocidad ÷ tiempo. F = ma.
1¦Fase de arranque¦Un velocista llega a <b>10 m/s</b> en <b>2 s</b>. ¿Aceleración (m/s²)?¦10 ÷ 2 = 5 m/s².
2¦Empuje contra la pista¦El velocista pesa <b>70 kg</b>. ¿Fuerza de rozamiento necesaria (N)?¦70 × 5 = 350 N.
3¦Reacción lenta¦A una velocidad máxima de <b>10 m/s</b>, ¿cuántos metros se pierden por reaccionar <b>0.1 s</b> tarde?¦10 × 0.1 = 1 m.
4¦Récord mundial¦100 m en <b>9.58 s</b>. ¿Velocidad media (m/s)?¦100 ÷ 9.58 ≈ 10.44 m/s.
@gymnast
h¦I₁ω₁ = I₂ω₂. Torque = peso × distancia de inclinación.
1¦Agruparse¦Una clavadista reduce a la mitad su momento de inercia. ¿En cuántas se convierten 2 volteretas en la misma caída?¦Mitad de inercia → doble giro → 4.
2¦Girar más rápido¦Una patinadora pasa de I = <b>12</b> a <b>4 kg·m²</b>, empezando a <b>2 rad/s</b>. ¿Nuevo giro (rad/s)?¦12 × 2 ÷ 4 = 6 rad/s.
3¦En la viga¦El centro de masa de una gimnasta de <b>50 kg</b> está <b>0.1 m</b> fuera de la viga. ¿Torque que la vuelca (N·m)?¦500 N × 0.1 m = 50 N·m.
@monsoon
h¦ΔT = Q ÷ (m × c).
1¦Capacidad calorífica¦¿Cuántas veces más energía necesita el agua que el suelo para calentarse lo mismo?¦4.2 ÷ 0.8 = 5.25 veces.
2¦El mismo sol¦<b>42 kJ</b> calientan 1 kg de agua 10 °C. ¿Cuánto calientan 1 kg de suelo seco (°C)?¦42 ÷ 0.8 = 52.5 °C.
3¦Viento de verano¦En verano la tierra está más caliente que el mar. ¿Hacia dónde sopla el viento de superficie?¦El aire caliente sube sobre la tierra; el aire fresco y húmedo del mar ocupa su lugar.
@cyclone
h¦Para pasar a m/s divide los km/h entre 3.6.
1¦Ciclón del norte¦¿En qué sentido gira un ciclón en el hemisferio <b>norte</b>?¦Antihorario: al girar en espiral hacia dentro, los vientos se desvían a la derecha.
2¦Umbral de huracán¦Convierte <b>119 km/h</b> a m/s.¦119 ÷ 3.6 ≈ 33.1 m/s.
3¦Al tocar tierra¦¿Por qué se debilitan los ciclones al llegar a tierra?¦Su energía viene del vapor del agua cálida del mar; la tierra corta ese combustible.
@forecast
h¦Divide las simulaciones con lluvia entre el total. Compara la pérdida esperada con el costo de protegerse.
1¦Lee el conjunto¦<b>7 de 10</b> simulaciones del modelo dan lluvia. ¿Probabilidad de lluvia (%)?¦7 ÷ 10 = 70%.
2¦Conjunto más grande¦<b>5 de 20</b> simulaciones dan lluvia. ¿Probabilidad (%)?¦5 ÷ 20 = 25%.
3¦Día deportivo¦Si llueve se pierden <b>$1,000</b> de comida; una carpa cuesta <b>$200</b>; la probabilidad de lluvia es del <b>30%</b>. ¿Qué haces?¦Pérdida esperada sin carpa = 0.3 × 1,000 = $300 > $200, así que alquila la carpa.
@satellite
h¦Tiempo = distancia ÷ 300,000 km/s.
1¦Retraso de la imagen¦¿Cuánto tarda la luz desde un satélite a <b>36,000 km</b> (s)?¦36,000 ÷ 300,000 = 0.12 s.
2¦Quieto en el cielo¦¿Cuántas horas tarda una órbita de un satélite geoestacionario?¦24 h: igual que la rotación de la Tierra.
3¦Lee la imagen¦La cima de la nube A está a −30 °C y la de la nube B a −70 °C. ¿Qué tormenta es más peligrosa?¦B: las cimas más frías están más altas: una tormenta más alta y más fuerte.
@route
h¦Minutos = km ÷ km/h × 60.
1¦Carretera de circunvalación¦La ruta A tiene <b>10 km</b> a <b>50 km/h</b>. ¿Minutos?¦10 ÷ 50 × 60 = 12 min.
2¦Por el centro¦La ruta B tiene <b>8 km</b> a <b>25 km/h</b>. ¿Minutos?¦8 ÷ 25 × 60 = 19.2 min.
3¦Elige¦¿Qué ruta debe elegir la app?¦La ruta A: más larga, pero 7 minutos más rápida.
@traffic
h¦Multiplica la densidad por la velocidad. Cola = autos extra por hora × horas.
1¦Flujo del carril¦En un carril hay <b>30 autos por km</b> que van a <b>60 km/h</b>. ¿Flujo (autos por hora)?¦30 × 60 = 1,800 autos por hora.
2¦Demasiados¦La demanda es de <b>2,000 autos por hora</b>, pero la capacidad es 1,800. ¿Cuántos autos se suman a la cola cada hora?¦2,000 − 1,800 = 200.
3¦Media hora después¦¿Cuántos autos tiene la cola después de <b>30 minutos</b>?¦200 × 0.5 = 100 autos.
@flightpath
h¦Suma el viento de cola y resta el de frente; luego divide la distancia entre la velocidad.
1¦Distancia gratis¦En un vuelo de <b>10 horas</b>, ¿cuántos km regala un viento de cola de <b>200 km/h</b>?¦200 × 10 = 2,000 km.
2¦Hacia el este¦<b>11,000 km</b> con una velocidad de <b>900 km/h</b> respecto al aire y <b>200 km/h de viento de cola</b>. ¿Horas?¦11,000 ÷ 1,100 = 10 h.
3¦Hacia el oeste¦El mismo viaje con <b>200 km/h de viento de frente</b>. ¿Horas?¦11,000 ÷ 700 ≈ 15.7 h.
4¦Sobre el globo¦¿Cuál es el camino más corto entre dos ciudades sobre una esfera?¦El círculo máximo: por eso el vuelo Nueva York–Delhi pasa sobre el Ártico.
@crane
h¦Torque = masa × 10 × distancia. Para el contrapeso, equilibra los torques.
1¦Torque de la pluma¦Un contenedor de <b>40 toneladas</b> cuelga a <b>30 m</b>. ¿Torque en <b>MN·m</b>? (g = 10)¦40,000 × 10 × 30 = 12,000,000 N·m = 12 MN·m.
2¦Contrapeso¦El contrapeso está <b>10 m</b> detrás del pivote. ¿Cuántas toneladas lo equilibran?¦40 × 30 ÷ 10 = 120 t.
3¦Carga el barco¦¿Dónde se colocan los contenedores más pesados?¦En el fondo: un centro de masa bajo mantiene el barco derecho.
`);
