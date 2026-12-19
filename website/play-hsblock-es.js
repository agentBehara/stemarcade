/* High-school chemistry game hsblock (H53, p- and d-block elements): play-screen text in Spanish. */
PLAY('es', `
@hsblock
h¦Para la basicidad cuenta solo los hidrógenos O–H, para la forma cuenta los pares de enlace más los pares solitarios, llena primero los orbitales d de uno en uno (regla de Hund) y haz que los estados de oxidación sumen la carga.
1¦El par inerte¦El talio (grupo 13, capa de valencia <b>6s² 6p¹</b>) puede mostrar +1 o +3, y el plomo (grupo 14, capa de valencia <b>6s² 6p²</b>) puede mostrar +2 o +4. ¿Cuáles son los estados de oxidación <b>más estables</b> del Tl y del Pb?¦Al bajar por los grupos 13 y 14, el par 6s² queda mal apantallado por los electrones 4f y 5d y no participa en el enlace (efecto del par inerte). Por eso Tl⁺ (+1) y Pb²⁺ (+2) son más estables, y Tl³⁺ y Pb⁴⁺ son oxidantes fuertes; +3 y +4 corresponden a los más ligeros Al y C.
2¦Un par solitario disponible¦Los hidruros del grupo 15 NH₃, PH₃ y AsH₃ son piramidales, con un <b>par solitario</b> en el átomo central. ¿Qué orden de <b>fuerza básica</b> es correcto?¦De N a P y a As el átomo crece (70, 110, 121 pm) y su electronegatividad baja (3.0, 2.1, 2.0), así que el par solitario se dispersa y está menos dispuesto a captar H⁺: NH₃ > PH₃ > AsH₃. El ángulo H–E–H baja de la misma forma, 107.8° → 93.6° → 91.8°.
3¦¿Cuántos H ácidos?¦En los oxoácidos del fósforo solo los átomos de H unidos al oxígeno (<b>P–OH</b>) pueden cederse como H⁺; el H unido directamente al P no puede. Mira la estructura del <b>H₃PO₃</b> y fija su <b>basicidad</b>.¦El H₃PO₃ tiene 2 grupos P–OH y 1 enlace P–H, así que es dibásico: basicidad 2, y forma NaH₂PO₃ y Na₂HPO₃. El H₃PO₂ (1 P–OH) es monobásico y el H₃PO₄ (3 P–OH) es tribásico.
4¦Forma del XeF₄¦El xenón tiene <b>8</b> electrones de valencia y forma <b>4</b> enlaces simples Xe–F en el XeF₄. Cuenta los pares de enlace y los pares solitarios del Xe. ¿Cuáles son su <b>forma</b> y su <b>hibridación</b>?¦4 electrones van a los 4 enlaces Xe–F y los otros 4 forman 2 pares solitarios, así que el Xe tiene 4 + 2 = 6 pares de electrones: sp³d², disposición octaédrica. Los 2 pares solitarios quedan opuestos, y los 4 átomos de F quedan en un plano cuadrado; «octaédrica» cuenta los pares solitarios como si fueran átomos.
5¦Electrones desapareados¦El manganeso (Z = 25) es <b>[Ar] 3d⁵ 4s²</b>. El <b>Mn²⁺</b> se forma al perder los dos electrones 4s. Llena sus orbitales 3d según la regla de Hund y fija <b>n</b>, el número de electrones desapareados.¦El Mn²⁺ es [Ar] 3d⁵: los 5 electrones entran uno en cada uno de los 5 orbitales d con espines paralelos, así que n = 5. Su momento de solo espín es μ = √(5 × 7) = √35 ≈ 5.92 BM, igual que el del Fe³⁺, que también es 3d⁵.
6¦Oxidante naranja¦En el dicromato de potasio <b>K₂Cr₂O₇</b> cada K es <b>+1</b>, cada O es <b>−2</b> y el compuesto es neutro. Fija el <b>estado de oxidación</b> del cromo.¦2(+1) + 2x + 7(−2) = 0, así que 2x = 14 − 2 = 12 y x = +6. El cromo (3d⁵ 4s¹) ha usado sus 6 electrones de valencia; en el KMnO₄ el manganeso llega a +7 de la misma manera.
`);
LABELS('es', `
basicity¦basicidad
unpaired electrons n¦electrones desapareados n
oxidation state of Cr¦estado de oxidación del Cr
tetrahedral · sp³¦tetraédrica · sp³
square planar · sp³d²¦plana cuadrada · sp³d²
see-saw · sp³d¦balancín · sp³d
octahedral · sp³d²¦octaédrica · sp³d²
s-block¦bloque s
d-block¦bloque d
p-block¦bloque p
lone pair¦par solitario
phosphorous acid¦ácido fosforoso
H⁺ given to NaOH per molecule¦H⁺ cedidos al NaOH por molécula
Xe: 8 valence electrons¦Xe: 8 electrones de valencia
F: 7 valence electrons¦F: 7 electrones de valencia
there are only 5 d orbitals¦solo hay 5 orbitales d
positive charge¦carga positiva
negative charge¦carga negativa
`);
