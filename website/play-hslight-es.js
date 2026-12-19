/* High-school physics game hslight (H59, electromagnetic waves and Maxwell's laws in words): play-screen text in Spanish. */
PLAY('es', `
@hslight
h¦Apunta los dedos de la mano derecha a lo largo de E y dóblalos hacia B: el pulgar indica la dirección de avance. Mide λ de una cresta a la siguiente. Para f y B₀, divide entre c = 3 × 10⁸ m/s y vigila las potencias de diez.
1¦¿Hacia dónde?¦En este instante el campo eléctrico <b>E</b> apunta <b>hacia arriba</b> donde el campo magnético <b>B</b> apunta <b>hacia dentro de la página</b>. ¿Hacia dónde viaja la onda?¦La onda viaja en la dirección de E × B. Dedos hacia arriba (E), dóblalos hacia dentro de la página (B): el pulgar apunta a la izquierda. Donde E apunta hacia abajo, B sale de la página, y E × B vuelve a apuntar a la izquierda.
2¦Lee la longitud de onda¦Es una instantánea congelada de una onda de radio sobre una regla en metros. Estira el corchete de una cresta a la siguiente y fija la <b>longitud de onda λ</b>.¦Las crestas están en 0 m, 2.5 m y 5 m de la regla, así que λ = 2.5 m. Dos puntos equivalentes cualesquiera, como dos valles, también están separados una longitud de onda.
3¦Halla la frecuencia¦La onda de radio tiene <b>λ = 2.5 m</b> y viaja a <b>c = 3 × 10⁸ m/s</b>. Con <b>f = c/λ</b>, sintoniza la radio en su frecuencia en MHz.¦f = c/λ = 3 × 10⁸ ÷ 2.5 = 1.2 × 10⁸ Hz = 120 MHz, en la banda VHF que usan las radios de los aviones.
4¦Compañero magnético¦En esta onda el campo eléctrico oscila hasta <b>E₀ = 6 V/m</b>. Con <b>E₀/B₀ = c</b>, fija el campo magnético máximo B₀ en unidades de 10⁻⁸ T.¦B₀ = E₀/c = 6 ÷ (3 × 10⁸) = 2 × 10⁻⁸ T. Los dos campos suben y bajan juntos; B parece diminuto en teslas, pero transporta tanta energía como E.
5¦Nombra la ley¦Las ecuaciones de Maxwell se pueden decir con palabras sencillas. ¿Qué ley dice: <b>un campo magnético variable crea un campo eléctrico</b>?¦Es la ley de inducción de Faraday: el imán en movimiento crea un campo eléctrico que empuja la corriente por la espira, como en un generador. La ley de Gauss relaciona los campos eléctricos con las cargas, y la ley de Gauss del magnetismo dice que no existen polos magnéticos aislados.
6¦La pieza que faltaba¦Una onda de luz cruza el espacio vacío, lejos de la antena que la emitió. ¿Qué idea <b>añadió Maxwell</b> a las leyes anteriores que hace posible una onda así?¦La corriente de desplazamiento de Maxwell: un campo eléctrico variable también crea un campo magnético. Junto con la ley de Faraday, cada campo variable crea al otro, así que la onda se sostiene sola y avanza a c = 3 × 10⁸ m/s. Las otras tres ideas ya se conocían antes que él.
`);
LABELS('es', `
B: out of the page¦B: sale de la página
into the page¦entra en la página
out of the page¦sale de la página
snapshot: frozen in time¦instantánea: congelada en el tiempo
animation slowed down¦animación ralentizada
radio tuner¦sintonizador de radio
scale¦escala
moving magnet¦imán en movimiento
induced electric field¦campo eléctrico inducido
aerial¦antena
empty space, far from the aerial¦espacio vacío, lejos de la antena
wavelength λ (m)¦longitud de onda λ (m)
frequency f (MHz)¦frecuencia f (MHz)
peak field B₀ (× 10⁻⁸ T)¦campo máximo B₀ (× 10⁻⁸ T)
To the right¦Hacia la derecha
To the left¦Hacia la izquierda
Straight up, along E¦Hacia arriba, a lo largo de E
Into the page, along B¦Hacia dentro, a lo largo de B
Gauss's law for electricity¦Ley de Gauss para la electricidad
Gauss's law for magnetism¦Ley de Gauss para el magnetismo
Faraday's law¦Ley de Faraday
Ampère–Maxwell law¦Ley de Ampère–Maxwell
Electric charges make electric fields¦Las cargas crean campos eléctricos
Magnets always have two poles¦Los imanes siempre tienen dos polos
Electric currents make magnetic fields¦Las corrientes crean campos magnéticos
A changing E field also makes a B field¦Un campo E variable también crea un B
`);
