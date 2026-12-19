/* Real-world game hscool (H70, cooling plant: heat pumps and heat exchangers): play-screen text in Spanish. */
PLAY('es', `
@hscool
h¦Calor por segundo = caudal (kg/s) × 4200 × cambio de temperatura. En un intercambiador, el calor que pierde el lado caliente es el que gana el lado frío. COP = calor movido ÷ electricidad usada.
1¦Alrededor del circuito¦Una enfriadora bombea refrigerante por un circuito: compresor → condensador → válvula de expansión → evaporador → vuelta. ¿Dónde <b>absorbe</b> calor el refrigerante?¦En el evaporador, el refrigerante frío y a baja presión hierve y absorbe calor del aire de la sala o del agua de los servidores. Más tarde cede ese calor en el condensador.
2¦Agua de refrigeración¦El agua de refrigeración pasa bajo los racks de servidores a <b>2 kg/s</b> y se calienta <b>5 °C</b>. ¿Cuánto calor se lleva cada segundo? (c = 4200 J/kg°C)¦Q = m c ΔT = 2 × 4200 × 5 = 42 000 W = 42 kW. Cada segundo el agua lleva 42 kJ de calor de los servidores a la sala de máquinas.
3¦Intercambiador de calor¦En la sala de máquinas, el agua tibia de la sala pasa junto a agua más fría en un intercambiador de calor. El lado caliente cede <b>42 kW</b>. El agua fría circula a <b>1 kg/s</b>. ¿Cuánto sube su temperatura? (c = 4200 J/kg°C)¦Calor perdido por el lado caliente = calor ganado por el lado frío, así que ΔT = 42 000 ÷ (1 × 4200) = 10 °C. La mitad de caudal que el lado caliente significa el doble de cambio de temperatura.
4¦¿En qué sentido?¦Un intercambiador puede hacer circular sus dos aguas en sentidos <b>opuestos</b> (contracorriente) o en el <b>mismo</b> sentido (flujo paralelo). ¿Por qué los ingenieros prefieren la contracorriente?¦En contracorriente el agua fría sale junto a la entrada caliente, así que puede calentarse por encima de la salida caliente y queda una diferencia de temperatura a lo largo de todo el equipo. En flujo paralelo ambas salidas solo se acercan a la misma temperatura intermedia, así que pasa menos calor.
5¦¿Qué tan buena es la enfriadora?¦Una enfriadora saca <b>36 kW</b> de calor de la sala de servidores mientras su compresor usa <b>8 kW</b> de potencia eléctrica. Ajusta su coeficiente de rendimiento, <b>COP = Q/W</b>.¦COP = 36 ÷ 8 = 4.5: cada kilovatio de electricidad mueve 4.5 kW de calor. El condensador expulsa 36 + 8 = 44 kW afuera, pero solo los 36 kW sacados de la sala cuentan como Q.
6¦Dimensiona en toneladas¦La refrigeración se vende a menudo en <b>toneladas de refrigeración</b>: <b>1 ton ≈ 3.5 kW</b> (el enfriamiento de fundir una tonelada de hielo en un día). Una sala de servidores necesita <b>70 kW</b> de refrigeración. ¿Cuántas toneladas son?¦70 ÷ 3.5 = 20 toneladas. Un aire acondicionado doméstico típico tiene unas 2 a 3 toneladas.
`);
LABELS('es', `
expansion valve¦válvula de expansión
compressor¦compresor
evaporator¦evaporador
condenser¦condensador
high pressure¦alta presión
low pressure¦baja presión
server hall¦sala de servidores
outside¦exterior
heat removed¦calor extraído
hot side¦lado caliente
cold side¦lado frío
temperature¦temperatura
along the exchanger¦a lo largo del intercambiador
hot side gives¦el lado caliente cede
cold flow¦caudal frío
counterflow¦contracorriente
parallel flow¦flujo paralelo
electricity¦electricidad
heat moved¦calor movido
server room¦sala de servidores
each block = 1 ton of cooling¦cada bloque = 1 tonelada de refrigeración
heat removed (kW)¦calor extraído (kW)
temperature rise (°C)¦subida de temperatura (°C)
COP (heat ÷ work)¦COP (calor ÷ trabajo)
cooling (tons)¦refrigeración (toneladas)
The condenser (outdoor coil)¦El condensador (serpentín exterior)
The evaporator (indoor coil)¦El evaporador (serpentín interior)
The compressor¦El compresor
The expansion valve¦La válvula de expansión
It is cheaper to build¦Es más barato de construir
The water flows faster¦El agua circula más rápido
More heat: cold can exit above hot exit¦Más calor: el frío supera la salida caliente
It needs no pump¦No necesita bomba
`);
