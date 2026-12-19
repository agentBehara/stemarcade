/* High-school physics game hsqubit (H93, qubits and information): play-screen text in Spanish. */
PLAY('es', `
@hsqubit
h¦Piensa en potencias de 2: 2⁴ = 16, 2⁶ = 64, 2¹⁰ = 1024. Una probabilidad es una amplitud al cuadrado. Los resultados entrelazados coinciden, pero cada lado por separado ve resultados aleatorios, así que no se envía ningún mensaje.
1¦Bits por mensaje¦Una sonda espacial puede enviar cualquiera de <b>64</b> mensajes igual de probables. ¿Cuántos <b>bits</b> necesita cada mensaje? Usa <b>bits = log₂ N</b>.¦Cada bit extra duplica el número de patrones: 2⁶ = 64, así que log₂ 64 = 6 bits. Con 5 bits solo hay 2⁵ = 32 patrones, demasiado pocos para 64 mensajes.
2¦Memoria de qubits¦Un ordenador cuántico tiene <b>10 qubits</b>. Para describir un estado general de ellos en un ordenador normal, guardas una <b>amplitud</b> por cada patrón de 0 y 1. ¿Cuántas amplitudes son?¦10 qubits tienen 2¹⁰ = 1024 patrones, de 00…0 a 11…1, y un estado general necesita una amplitud para cada uno: 1024 amplitudes. Cada qubit extra duplica el número, así que 20 qubits ya necesitan cerca de un millón.
3¦Mide el qubit¦Un qubit está en el estado <b>0.6|0⟩ + 0.8|1⟩</b>. Lo mides. ¿Cuál es la probabilidad de obtener <b>0</b>, en porcentaje?¦La probabilidad es la amplitud al cuadrado: 0.6² = 0.36 = 36 % para 0, y 0.8² = 0.64 = 64 % para 1, que suman 100 %. Responder 60 % es olvidar elevar la amplitud al cuadrado.
4¦Par entrelazado¦Alicia y Bob comparten un par entrelazado en el estado de Bell <b>(|00⟩ + |11⟩)/√2</b> y están muy lejos. Alicia mide su qubit y obtiene <b>0</b>. ¿Qué se deduce?¦En este estado de Bell los dos resultados siempre coinciden, así que Bob obtendrá 0. Pero Alicia no puede elegir su resultado: en cada lado por separado los resultados son aleatorios, 50/50, así que no se envía ningún mensaje. Solo ven la coincidencia cuando comparan notas con una señal ordinaria.
5¦Capacidad del canal¦Un enlace de radio tiene un ancho de banda <b>B = 1 MHz</b> y una relación señal-ruido <b>S/N = 15</b>. Usa <b>C = B log₂(1 + S/N)</b> para hallar el máximo de datos que puede llevar sin errores, en Mbit/s.¦1 + S/N = 1 + 15 = 16, y log₂ 16 = 4 porque 2⁴ = 16. C = 1 MHz × 4 = 4 Mbit/s. Más ruido bajaría este límite, y ningún código puede superarlo.
6¦Código de repetición¦Para proteger cada bit, el emisor lo transmite <b>tres veces</b> (1 → 111, 0 → 000) y el receptor hace una <b>votación por mayoría</b>. En cada bloque de 3, ¿cuántos bits invertidos puede corregir siempre este código?¦Con una inversión, p. ej. 111 → 101, dos copias siguen bien y la votación da 1. Con dos inversiones, 111 → 001, la votación da 0, que es incorrecto. Así que el código corrige 1 inversión de cada 3, a costa de enviar 3 veces más bits.
7¦Clave cuántica¦Alicia envía a Bob fotones individuales para crear una clave secreta (<b>distribución cuántica de claves</b>). Eva mide en secreto algunos de los fotones por el camino. ¿Cómo pueden descubrirlo Alicia y Bob?¦Medir un qubit desconocido en general lo cambia, y un qubit desconocido no se puede copiar perfectamente. Así que las medidas de Eva añaden errores. Cuando Alicia y Bob comparan en público una muestra de sus bits, demasiados errores muestran que alguien escuchó, y desechan esa clave.
8¦Fácil de comprobar¦<b>P</b>: problemas que se resuelven en tiempo polinómico. <b>NP</b>: problemas cuyas respuestas se comprueban en tiempo polinómico. <b>PSPACE</b>: problemas que se resuelven con memoria polinómica. ¿Qué afirmación se sabe que es cierta?¦Si puedes resolver un problema rápido, puedes comprobar una respuesta rápido, así que P ⊆ NP. Comprobar todas las respuestas posibles una a una, reutilizando la misma memoria, solo necesita memoria polinómica, así que NP ⊆ PSPACE. Si P = NP sigue sin resolverse: nadie lo ha demostrado en ningún sentido.
`);
LABELS('es', `
number of bits¦número de bits
number of amplitudes¦número de amplitudes
chance of 0 (%)¦probabilidad de 0 (%)
capacity (Mbit/s)¦capacidad (Mbit/s)
Bob gets 0, so Alice can signal faster than light¦Bob obtiene 0, así que Alicia puede enviar señales más rápido que la luz
Bob gets 0, but no message travels faster than light¦Bob obtiene 0, pero ningún mensaje viaja más rápido que la luz
Bob still gets 0 or 1 at random, 50/50¦Bob sigue obteniendo 0 o 1 al azar, 50/50
Bob gets 1, always the opposite result¦Bob obtiene 1, siempre el resultado opuesto
None: it can only detect errors¦Ninguno: solo puede detectar errores
1 flipped bit out of 3¦1 bit invertido de cada 3
2 flipped bits out of 3¦2 bits invertidos de cada 3
All 3 flipped bits¦Los 3 bits invertidos
The photons arrive later than expected¦Los fotones llegan más tarde de lo previsto
The key comes out longer than planned¦La clave sale más larga de lo planeado
Her measuring disturbs them: errors appear¦Su medida los perturba: aparecen errores
They cannot: she stays hidden¦No pueden: ella queda oculta
It is proved that PSPACE ⊆ NP ⊆ P¦Está demostrado que PSPACE ⊆ NP ⊆ P
It is proved that P ≠ NP¦Está demostrado que P ≠ NP
P and NP have no problem in common¦P y NP no tienen ningún problema en común
It is proved that P ⊆ NP ⊆ PSPACE¦Está demostrado que P ⊆ NP ⊆ PSPACE
Alice¦Alicia
Bob¦Bob
Eve¦Eva
noise¦ruido
majority vote¦votación por mayoría
`);
