/* High-school chemistry game hscrystal (H29, the solid state): play-screen text in Spanish. */
PLAY('es', `
@hscrystal
h¦Cuenta cada átomo por la parte que queda dentro de la celda: vértice ⅛, cara ½, centro 1. Pasa los pm a cm (1 pm = 10⁻¹⁰ cm) antes de usar ρ = Z M / (a³ Nₐ).
1¦Vértices y caras¦En un cristal cúbico, los átomos de <b>A</b> están en los <b>vértices</b> y los de <b>B</b> en los <b>centros de las caras</b> de la celda unidad. ¿Cuál es la fórmula del compuesto?¦Cada uno de los 8 vértices lo comparten 8 celdas: 8 × ⅛ = 1 A. Cada una de las 6 caras la comparten 2 celdas: 6 × ½ = 3 B. Así que la fórmula es AB₃; A₄B₃ olvida que los átomos se comparten.
2¦Diagonal del cubo¦Un metal cristaliza en una red <b>bcc</b> con arista <b>a = 400 pm</b>. Sus átomos se tocan a lo largo de la diagonal del cubo, así que <b>√3 a = 4r</b>. Ajusta el radio atómico r (√3 ≈ 1.73).¦4r = √3 a = 1.73 × 400 = 692 pm, así que r = 692 ÷ 4 = 173 pm. A lo largo de la diagonal de una cara, los átomos de la bcc no se tocan.
3¦Pesar una celda unidad¦Un metal de masa molar <b>72 g/mol</b> forma una red <b>fcc</b> (Z = 4) con arista <b>a = 400 pm = 4 × 10⁻⁸ cm</b>. Toma Nₐ = 6 × 10²³ por mol. Ajusta su densidad <b>ρ = Z M / (a³ Nₐ)</b>.¦a³ = 64 × 10⁻²⁴ cm³, así que a³Nₐ = 64 × 10⁻²⁴ × 6 × 10²³ = 38.4 cm³. ρ = 4 × 72 ÷ 38.4 = 288 ÷ 38.4 = 7.5 g/cm³, parecida a la del hierro.
4¦¿Qué tan llena está la caja?¦El sodio tiene una estructura <b>bcc</b>: 2 átomos por celda, que se tocan a lo largo de la diagonal del cubo. ¿Qué <b>porcentaje</b> del volumen de la celda ocupan los átomos?¦Con √3 a = 4r, el volumen de 2 esferas dividido entre a³ es √3π/8 ≈ 0.68, así que se ocupa el 68%. El 52.4% es la cúbica simple, el 74% es fcc o hcp, y el 32% es el espacio vacío de la bcc.
5¦Huecos escondidos¦El cobre es <b>ccp (fcc)</b> con <b>4</b> átomos por celda unidad. Un conjunto compacto de N átomos tiene N huecos octaédricos y <b>2N</b> huecos tetraédricos. Ajusta el número de <b>huecos tetraédricos</b> en una celda unidad.¦2N = 2 × 4 = 8, uno en el centro de cada uno de los 8 cubitos dentro de la celda. Los 4 huecos octaédricos están en el centro del cubo y en los centros de las 12 aristas (1 + 12 × ¼ = 4).
6¦Un ion en el hueco¦En la sal gema, r(Na⁺) = <b>102 pm</b> y r(Cl⁻) = <b>181 pm</b>. Calcula la razón de radios r₊/r₋. ¿Cuál es el <b>número de coordinación</b> y la forma alrededor de cada Na⁺?¦102 ÷ 181 ≈ 0.56, que está entre 0.414 y 0.732, así que cada Na⁺ está rodeado por 6 Cl⁻ en los vértices de un octaedro. Por debajo de 0.414 sería 4 (tetraédrico); por encima de 0.732 sería 8 (cúbico, como en el CsCl).
`);
LABELS('es', `
radius r (pm)¦radio r (pm)
density (g/cm³)¦densidad (g/cm³)
tetrahedral voids¦huecos tetraédricos
A at the 8 corners¦A en los 8 vértices
B at the 6 face centres¦B en los 6 centros de cara
atoms overlap!¦¡los átomos se solapan!
gap along the diagonal¦hueco a lo largo de la diagonal
atoms just touch¦los átomos justo se tocan
bcc: corner + body-centre atoms¦bcc: átomos en vértices + centro
sodium: bcc¦sodio: bcc
Cu atom¦átomo de Cu
tetrahedral void¦hueco tetraédrico
only 8 fit in one cell!¦¡solo caben 8 en una celda!
3 · triangular¦3 · triangular plana
4 · tetrahedral¦4 · tetraédrica
6 · octahedral¦6 · octaédrica
8 · cubic¦8 · cúbica
`);
