/* Real-world game hsdesal (H130, the desalination plant): play-screen text in Spanish. */
PLAY('es', `
@hsdesal
h¦Para el NaCl, i = 2 porque se separa en Na⁺ y Cl⁻. La membrana retiene la sal, así que toda la sal que entra sale en la salmuera. 1 MWh = 1000 kWh, y un día tiene 24 h.
1¦Presión osmótica¦El agua de mar se parece a una disolución de NaCl <b>0.55 mol/L</b>. El NaCl se separa en Na⁺ y Cl⁻, así que <b>i = 2</b>. Usa <b>π = iMRT</b> con <b>R = 0.083 L·bar/(mol·K)</b> y <b>T = 300 K</b>. Ajusta la presión osmótica al bar más cercano.¦π = iMRT = 2 × 0.55 × 0.083 × 300 ≈ 27.4 bar, es decir, unos 27 bar: cerca de 27 veces la presión del aire que nos rodea.
2¦Vencer la presión osmótica¦Si no se hace nada, el agua pasa a través de la membrana del <b>agua pura</b> al <b>agua de mar</b>. La planta empuja el agua de mar a <b>60 bar</b>, más que su presión osmótica de <b>27 bar</b>. ¿Por qué el empuje debe superar π?¦La ósmosis empuja el agua hacia el lado salado como si tuviera una presión π = 27 bar. Un empuje mayor que π la vence e invierte el flujo neto: las moléculas de agua salen del agua de mar a través de la membrana y los iones de sal se quedan atrás. Los 60 − 27 = 33 bar de más impulsan el flujo.
3¦Recuperación¦Cada hora entran <b>100 m³</b> de agua de mar en las membranas y salen <b>45 m³</b> de agua dulce. Ajusta la <b>recuperación</b> de la planta en %.¦Recuperación = agua dulce que sale ÷ agua de mar que entra × 100 % = 45 ÷ 100 × 100 % = 45 %. Los otros 100 − 45 = 55 m³ salen como salmuera.
4¦Salinidad de la salmuera¦El agua de mar contiene <b>35 g/L</b> de sal (35 kg en cada m³). Las membranas retienen toda la sal, así que la sal de <b>100 m³</b> de alimentación sale en solo <b>55 m³</b> de salmuera. Ajusta el contenido de sal de la salmuera, al g/L más cercano.¦Sal que entra = 35 × 100 = 3500 kg. Toda sale en 55 m³ de salmuera: 3500 ÷ 55 ≈ 63.6 kg/m³, unos 64 g/L, casi el doble de salada que el mar. Los emisarios reparten la salmuera para que se mezcle rápido.
5¦Energía por día¦La ósmosis inversa necesita unos <b>3.5 kWh</b> de electricidad por cada m³ de agua dulce, y la ciudad necesita <b>100 000 m³</b> al día. Ajusta la energía que usa la planta cada día en MWh (1 MWh = 1000 kWh).¦E = 3.5 × 100 000 = 350 000 kWh, y 350 000 ÷ 1000 = 350 MWh cada día.
6¦Potencia media¦La planta usa <b>350 MWh</b> cada día y funciona sin parar, <b>24 h</b> al día. Ajusta su potencia eléctrica media en MW, con un decimal.¦P = E ÷ t = 350 MWh ÷ 24 h ≈ 14.58 MW, unos 14.6 MW. Las plantas grandes suelen construirse junto a una central eléctrica o a un parque solar o eólico.
7¦Recuperar energía¦La salmuera que sale de las membranas pasa por un <b>recuperador de energía</b> que también está unido a la tubería del <b>agua de mar</b> que entra. ¿Cómo reduce el consumo de energía de la planta?¦La salmuera sale de las membranas todavía casi a la presión completa de la bomba. El dispositivo pasa esa presión directamente al agua de mar que entra, así que la bomba de alta presión solo tiene que aportar la pequeña diferencia. Esto ahorra una gran parte de la energía de bombeo.
8¦Pretratamiento¦Antes de la bomba de alta presión, el agua de mar pasa por una <b>rejilla de toma</b>, un <b>filtro de arena</b> y finos <b>filtros de cartucho</b>. ¿Por qué hace falta este pretratamiento?¦Los poros de la membrana son mucho más pequeños que cualquier grano de arena o célula viva. La arena, las algas, las bacterias y el aceite la cubrirían y la taparían, el caudal bajaría y la bomba necesitaría cada vez más presión. Los filtros no quitan la sal disuelta: eso solo lo hace la membrana.
`);
LABELS('es', `
osmotic pressure (bar)¦presión osmótica (bar)
fresh-water recovery (%)¦recuperación de agua (%)
brine salinity (g/L)¦salinidad de la salmuera (g/L)
plant energy per day (MWh)¦energía diaria (MWh)
plant average power (MW)¦potencia media (MW)
piston¦pistón
seawater¦agua de mar
pure water¦agua pura
membrane¦membrana
sea intake¦toma de mar
filters¦filtros
high-pressure pump¦bomba de alta presión
fresh water¦agua dulce
brine¦salmuera
energy-recovery device¦recuperador de energía
intake screen¦rejilla de toma
sand filter¦filtro de arena
cartridge filter¦filtro de cartucho
To force the salt ions through the membrane¦Para empujar la sal por la membrana
To heat it so that the salt settles out¦Para calentarla y que la sal se deposite
Above π the net flow of water reverses¦Por encima de π se invierte el flujo neto
To stretch the membrane so that its pores open¦Para estirar la membrana y que se abran sus poros
The warm brine heats up the incoming seawater¦La salmuera caliente calienta el agua de mar que entra
The brine's pressure pushes new seawater in¦La presión de la salmuera empuja agua de mar nueva
It takes the salt out, so the pump works less¦Quita la sal, así que la bomba trabaja menos
Salt crystals from the brine store the energy¦Los cristales de sal de la salmuera guardan la energía
To remove most of the salt before the membrane¦Para quitar casi toda la sal antes de la membrana
To warm the seawater so that it flows easily¦Para templar el agua de mar y que fluya con facilidad
To raise the pressure that the membrane needs¦Para subir la presión que necesita la membrana
Sand, algae and oil would clog the membranes¦Arena, algas y aceite taparían las membranas
`);
