/* Chemistry game k11hydrocarbon (H214, hydrocarbons): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@k11hydrocarbon
h¦Cuenta átomos: cada C da un CO₂, cada dos H dan un H₂O, y luego cuenta los átomos de oxígeno necesarios. Para los isómeros, dibuja primero la cadena más larga y luego pasa uno o dos carbonos a ramificaciones.
1¦Cuenta los carbonos¦Un <b>alquino</b> sigue la fórmula <b>CₙH₂ₙ₋₂</b>. Una molécula de alquino tiene <b>8</b> átomos de hidrógeno. ¿Cuántos átomos de carbono tiene?¦2n − 2 = 8, así que 2n = 10 y n = 5. La molécula es C₅H₈ (pentino).
2¦Ponle nombre¦Un hidrocarburo tiene la fórmula <b>C₃H₆</b> y un <b>doble enlace C=C</b>. ¿Cómo se llama?¦Tres carbonos dan la raíz prop-, y un doble enlace C=C da la terminación -eno: propeno, CH₂=CH–CH₃. El propano es C₃H₈ y el propino C₃H₄.
3¦Formas del hexano¦El hexano, <b>C₆H₁₄</b>, puede formar una cadena recta o con ramificaciones. ¿Cuántos <b>isómeros estructurales</b> distintos tiene?¦Hexano lineal; 2-metilpentano; 3-metilpentano; 2,2-dimetilbutano; 2,3-dimetilbutano. Son 5 isómeros.
4¦Ajusta la combustión¦Completa la ecuación de la combustión del butano: <b>2 C₄H₁₀ + ? O₂ → 8 CO₂ + 10 H₂O</b>. ¿Qué número va delante del O₂?¦Átomos de oxígeno a la derecha: 8 × 2 + 10 × 1 = 26. Cada O₂ tiene 2, así que 26 ÷ 2 = 13 O₂.
5¦CO₂ del etano¦Arden por completo <b>3 mol</b> de etano, C₂H₆: <b>2 C₂H₆ + 7 O₂ → 4 CO₂ + 6 H₂O</b>. Un mol de CO₂ tiene una masa de <b>44 g</b>. ¿Qué masa de CO₂ se forma?¦Cada C₂H₆ da 2 CO₂, así que 3 mol dan 3 × 2 = 6 mol de CO₂, y 6 × 44 = 264 g.
6¦Prueba del agua de bromo¦En el laboratorio se burbujea gas eteno en <b>agua de bromo</b> naranja, y el color naranja desaparece enseguida al formarse <b>1,2-dibromoetano</b>. ¿Qué tipo de reacción es?¦El Br₂ se adiciona al doble enlace C=C, así que los dos átomos de bromo se unen a la molécula y no se desprende nada. Es una adición, la reacción típica de los alquenos.
7¦Metano a la luz del sol¦En un laboratorio se mezclan metano y cloro a la <b>luz del sol</b>. En el primer paso se sustituye <b>un átomo de hidrógeno</b> del metano. ¿Cuáles son los productos de este paso?¦Es una sustitución: un Cl ocupa el lugar de un H, y se forma clorometano, CH₃Cl; el H que salió se une al otro Cl como HCl.
8¦Un anillo testarudo¦El benceno, <b>C₆H₆</b>, se dibuja a menudo con <b>tres dobles enlaces C=C</b>, pero <b>no</b> decolora rápido el agua de bromo como los alquenos. ¿Por qué?¦Los seis electrones π están deslocalizados por el anillo, lo que hace al benceno muy estable. Una adición rompería ese anillo de electrones, así que el benceno prefiere la sustitución.
`);
LABELS('es', `
carbon atoms¦átomos de carbono
isomers of hexane¦isómeros del hexano
O₂ needed (mol)¦O₂ necesario (mol)
CO₂ formed (g)¦CO₂ formado (g)
Propane¦Propano
Propyne¦Propino
Propene¦Propeno
Butene¦Buteno
Substitution¦Sustitución
Combustion¦Combustión
Addition¦Adición
Elimination¦Eliminación
CH₄Cl₂ alone¦Solo CH₄Cl₂
CH₂Cl₂ and H₂¦CH₂Cl₂ y H₂
CH₃Cl and HCl¦CH₃Cl y HCl
Carbon, HCl and H₂¦Carbono, HCl y H₂
It is really a saturated alkane with a ring¦En realidad es un alcano saturado en anillo
Its π electrons spread round the whole ring¦Sus electrones π se reparten por todo el anillo
Its hydrogen atoms block the bromine from it¦Sus hidrógenos le tapan el paso al bromo
Bromine water cannot dissolve any benzene¦El agua de bromo no puede disolver benceno
`);
