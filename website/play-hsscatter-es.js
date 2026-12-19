/* Physics game hsscatter (H131, scattering of light): play-screen text in Spanish. */
PLAY('es', `
@hsscatter
h¦Para una razón de dispersión, divide la longitud de onda mayor entre la menor y eleva el resultado a la cuarta potencia (elévalo al cuadrado y otra vez al cuadrado). Para las pérdidas a lo largo de un camino, multiplica la fracción que queda en cada kilómetro; no sumes simplemente los porcentajes. En las rondas de elección, piensa en el tamaño de las partículas comparado con la longitud de onda.
1¦Cielo azul¦En un día despejado, el cielo lejos del Sol se ve <b>azul</b>, aunque la luz solar es una mezcla de <b>todos los colores</b>. ¿Por qué?¦Las moléculas del aire son mucho más pequeñas que la longitud de onda de la luz, así que dispersan mucho más las longitudes de onda cortas (Rayleigh, I ∝ 1/λ⁴). La parte azul de la luz solar se dispersa por todo el cielo y llega a tus ojos desde todas las direcciones. El violeta se dispersa aún más, pero la luz solar trae menos violeta y nuestros ojos son menos sensibles a él.
2¦Atardecer rojo¦Al <b>mediodía</b> el Sol se ve blanco amarillento, pero al <b>atardecer</b> se ve rojo anaranjado. ¿Por qué?¦Al atardecer la luz atraviesa muchas veces más aire que al mediodía. Por el camino, la mayor parte del azul y del violeta se dispersa hacia los lados, así que la luz que te llega directamente del Sol es sobre todo naranja y roja. Todos los colores viajan a la misma velocidad en el aire, y el Sol mismo no cambia.
3¦Rojo de peligro¦Las luces de freno, las señales de peligro y las lámparas de aviso de los mástiles altos son <b>rojas</b>. ¿Por qué el rojo es buena elección en una tarde con <b>calima</b>?¦La dispersión crece como 1/λ⁴, y el rojo tiene la longitud de onda más larga que podemos ver, así que la calima y la neblina sacan de su camino menos luz de una lámpara roja. Más de esa luz llega a conductores y pilotos lejanos. En realidad los fotones rojos llevan la menor energía, y nuestros ojos son más sensibles a la luz verde amarillenta.
4¦Azul contra rojo¦Las moléculas del aire dispersan la luz con intensidad <b>I ∝ 1/λ⁴</b>. ¿Cuántas veces más se dispersa la <b>luz azul (400 nm)</b> que la <b>luz roja (700 nm)</b>? Da la respuesta con 1 decimal.¦Razón = (700 ÷ 400)⁴ = 1.75⁴. 1.75² = 3.0625 y 3.0625² ≈ 9.38, así que el azul se dispersa unas 9.4 veces más que el rojo. Si olvidas la cuarta potencia obtienes solo 1.75.
5¦Azul contra naranja¦Luz azul celeste de <b>450 nm</b> y luz naranja de <b>600 nm</b> llegan a las mismas moléculas del aire. Usando <b>I ∝ 1/λ⁴</b>, ¿cuántas veces más se dispersa la luz azul? Da la respuesta con 1 decimal.¦Razón = (600 ÷ 450)⁴ = (4 ÷ 3)⁴ = 256 ÷ 81 ≈ 3.16, unas 3.2. Los colores con longitudes de onda más parecidas se diferencian menos, pero el azul se sigue dispersando unas tres veces más.
6¦Haz invisible¦Un puntero láser rojo en una habitación limpia y sin polvo hace un <b>punto</b> brillante en la pared, pero desde un lado no puedes ver el <b>haz</b>. ¿Por qué no?¦Solo ves la luz que entra en tus ojos. El haz va recto a la pared, y las diminutas moléculas del aire dispersan hacia los lados solo una fracción muy pequeña, demasiado poca para verla. El punto se ve porque la pared dispersa la luz en todas las direcciones. Nunca mires a un láser ni apuntes con él a personas o aviones.
7¦¿Qué vaso brilla?¦Un haz láser atraviesa un vaso de <b>leche diluida</b> y un vaso de <b>agua salada</b>. ¿En cuál puedes ver el haz desde un lado?¦La leche es un coloide: gotitas de grasa y grumos de proteína, mucho más grandes que las moléculas pero demasiado pequeños para verlos, dispersan la luz de todos los colores, así que el camino del haz brilla (el efecto Tyndall). El agua salada es una disolución verdadera: sus iones son casi tan pequeños como las moléculas y no dispersan casi nada, así que el haz sigue invisible, igual que en aire limpio.
8¦El azul se apaga con la distancia¦En aire con calima, cada <b>kilómetro</b> dispersa el <b>10 %</b> de la luz azul que aún queda en un haz. ¿Qué porcentaje de la luz azul queda después de <b>3 km</b>?¦Cada kilómetro deja pasar el 90 % de lo que entró: 0.9 × 0.9 × 0.9 = 0.9³ = 0.729, así que queda alrededor del 73 %. Restar 3 × 10 % = 30 % daría 70 %, pero cada pérdida es el 10 % de una cantidad menor.
`);
LABELS('es', `
blue ÷ red scattering¦dispersión azul ÷ roja
blue ÷ orange scattering¦dispersión azul ÷ naranja
blue light left (%)¦luz azul que queda (%)
noon¦mediodía
sunset¦atardecer
dilute milk¦leche diluida
salt water¦agua salada
Air molecules scatter blue far more than red¦El aire dispersa el azul mucho más que el rojo
Sunlight is mostly blue light to begin with¦La luz solar ya es casi toda azul desde el principio
The sky reflects the blue of the oceans¦El cielo refleja el azul de los océanos
Air absorbs red light and gives out blue light¦El aire absorbe el rojo y emite luz azul
The Sun cools down and reddens in the evening¦El Sol se enfría y se enrojece por la tarde
The long path through air scatters blue out¦El largo camino por el aire quita el azul
Red light travels faster through the air¦La luz roja viaja más rápido por el aire
Evening clouds reflect only the red light¦Las nubes de la tarde solo reflejan la luz roja
Red light has the most energy per photon¦La luz roja tiene más energía por fotón
Our eyes are most sensitive to red light¦Nuestros ojos son más sensibles al rojo
Red is scattered least, so it goes farthest¦El rojo se dispersa menos y llega más lejos
Haze turns the light of every lamp red¦La calima vuelve roja la luz de toda lámpara
The laser light is too weak to be seen¦La luz del láser es demasiado débil para verse
Light moves too fast for the eye to follow¦La luz va demasiado rápido para el ojo
Laser beams are invisible infrared light¦Los láseres son luz infrarroja invisible
Clean air scatters almost none sideways¦El aire limpio casi no la dispersa a los lados
Dilute milk: its colloid particles scatter it¦Leche diluida: sus coloides la dispersan
Salt water: its dissolved ions scatter it¦Agua salada: sus iones disueltos la dispersan
Both: every liquid makes the beam show up¦Ambos: todo líquido hace que se vea el haz
Neither: a beam never shows in a liquid¦Ninguno: un haz nunca se ve en un líquido
`);
