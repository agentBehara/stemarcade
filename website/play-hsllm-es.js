/* Real-world game hsllm (H171, language models): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@hsllm
h¦Las probabilidades de palabras siguientes distintas simplemente se suman. Para softmax, eleva e a cada puntuación y divide un resultado entre el total. Convierte una razón como 3 palabras : 4 tokens en una multiplicación.
1¦¿Qué está practicando?¦Un modelo de lenguaje se entrena con una enorme cantidad de texto. Durante el entrenamiento, ¿qué practica una y otra vez?¦El entrenamiento oculta el siguiente token, deja que el modelo dé probabilidades para él y luego ajusta miles de millones de números (pesos) para que el token real obtenga una probabilidad mayor. Repetido con enormes cantidades de texto, esto le enseña gramática, estilo y muchos datos, pero el modelo nunca guarda una lista comprobada de hechos.
2¦Contar tokens¦Un modelo lee el texto como <b>tokens</b>: palabras enteras o trozos de palabras. En inglés, unas <b>3 palabras</b> forman <b>4 tokens</b>. ¿Cuántos tokens tiene, más o menos, una redacción de <b>3000 palabras</b>?¦tokens ≈ palabras × 4 ÷ 3 = 3000 × 4 ÷ 3 = 4000 tokens. Las palabras largas o raras se dividen en varios trozos, por eso hay más tokens que palabras.
3¦¿Alfombra o suelo?¦Después de "El gato se sentó en" el modelo da estas probabilidades para la palabra siguiente: <b>alfombra 0.50</b>, <b>suelo 0.30</b>, <b>sofá 0.15</b>, <b>luna 0.05</b>. ¿Cuál es la probabilidad de que la siguiente palabra sea <b>alfombra o suelo</b>, en %?¦Solo puede venir una palabra, así que las probabilidades se suman: 0.50 + 0.30 = 0.80 = 80 %. Las cuatro juntas suman 0.50 + 0.30 + 0.15 + 0.05 = 1, es decir, 100 %.
4¦Softmax¦Antes de softmax el modelo da puntuaciones a dos palabras: <b>alfombra = 2</b> y <b>suelo = 0</b>. Softmax convierte cada puntuación s en <b>eˢ</b> y la divide entre el total de todos los valores eˢ. Usando <b>e ≈ 2.718</b>, fija la probabilidad de alfombra, en %.¦e² ≈ 2.718² ≈ 7.389 y e⁰ = 1, así que P(alfombra) = 7.389 ÷ (7.389 + 1) = 7.389 ÷ 8.389 ≈ 0.881 = 88.1 %. Una diferencia de puntuación de solo 2 ya hace que alfombra sea unas 7.4 veces más probable que suelo.
5¦Sube la temperatura¦Un ajuste llamado <b>temperatura</b> cambia cómo elige el modelo entre sus probabilidades para la palabra siguiente. ¿Qué pasa cuando se <b>sube</b> la temperatura?¦Las puntuaciones se dividen entre la temperatura antes de softmax. Una temperatura más alta las acerca entre sí, así que las probabilidades se vuelven más planas: las palabras menos probables se eligen más a menudo y el texto se vuelve más variado y sorprendente. Una temperatura baja hace lo contrario y casi siempre elige la palabra más probable.
6¦Ventana de contexto¦El modelo solo puede mirar <b>8000 tokens</b> a la vez: su <b>ventana de contexto</b>. Una novela larga tiene unos <b>120 000 tokens</b>. ¿Cuántas ventanas completas de texto ocupa la novela?¦ventanas = 120 000 ÷ 8000 = 15. El modelo no puede ver toda la novela a la vez, así que las herramientas la dividen en trozos o guardan resúmenes cortos de las partes anteriores.
7¦Velocidad de escritura¦Un modelo escribe <b>50 tokens por segundo</b>. ¿Cuánto tarda en escribir una respuesta de <b>4000 tokens</b>, en segundos?¦tiempo = tokens ÷ ritmo = 4000 ÷ 50 = 80 s, más o menos 1 minuto y 20 segundos. Cada token necesita una pasada completa por la red, por eso las respuestas largas tardan más.
8¦Fluido pero falso¦Un modelo escribe un párrafo fluido sobre una científica famosa, con una fecha <b>inventada</b> y un premio que ella nunca ganó: una <b>alucinación</b>. ¿Por qué ocurre y qué debes hacer?¦El modelo elige palabras que probablemente siguen, no hechos que haya comprobado, así que una frase puede sonar segura y aun así ser falsa. No intenta engañar a nadie. Comprueba las afirmaciones importantes con fuentes fiables, como libros de texto, sitios oficiales o expertos.
`);
LABELS('es', `
tokens in the essay¦tokens de la redacción
chance of mat or floor (%)¦probabilidad de alfombra o suelo (%)
chance of mat (%)¦probabilidad de alfombra (%)
windows needed¦ventanas necesarias
writing time (s)¦tiempo de escritura (s)
Looking up answers in a fact database¦Busca respuestas en una base de datos
Predicting the next token from those before¦Predice el siguiente token a partir de los anteriores
Searching the web for every answer¦Busca en la web cada respuesta
Memorising whole books word for word¦Memoriza libros enteros palabra por palabra
Sharper: it always picks the top word¦Más picudas: siempre la palabra más probable
It learns new facts as it writes¦Aprende datos nuevos mientras escribe
It writes faster but the same words¦Escribe más rápido, con las mismas palabras
Flatter: more varied, surprising words¦Más planas: palabras más variadas y sorprendentes
It wants to fool you; never use it¦Quiere engañarte; no lo uses nunca
Its memory is full; restart the chat¦Su memoria está llena; reinicia el chat
Likely words, not checked facts: check sources¦Palabras probables, no hechos comprobados: verifica fuentes
It sounds sure, so the facts are right¦Suena seguro, así que los datos son correctos
w: words¦palabras
w: tokens¦tokens
w: The cat sat on the ___¦El gato se sentó en ___
w: mat¦alfombra
w: floor¦suelo
w: sofa¦sofá
w: moon¦luna
w: book¦libro
w: context window¦ventana de contexto
`);
