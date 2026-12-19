/* High-school chemistry game hscoord (H34, coordination compounds): play-screen text in Spanish. */
PLAY('es', `
@hscoord
h¦Los ligandos neutros (NH₃, H₂O, en) tienen carga 0; CN⁻, Cl⁻ y F⁻ tienen −1 y el oxalato −2. Para el número de coordinación cuenta átomos donadores, no ligandos.
1¦Carga del metal¦El ferricianuro de potasio es <b>K₃[Fe(CN)₆]</b>. Cada ligando CN⁻ tiene carga <b>−1</b>, y los tres iones K⁺ muestran que el ion complejo tiene carga <b>−3</b>. Ajusta el <b>estado de oxidación</b> x del hierro.¦x + 6 × (−1) = −3, así que x = −3 + 6 = +3. El hierro es Fe³⁺, por eso el compuesto también se llama hexacianoferrato(III) de potasio.
2¦Ligandos de dos manos¦En <b>[Co(en)₂Cl₂]⁺</b>, cada etano-1,2-diamina (en, H₂N–CH₂–CH₂–NH₂) se une por <b>ambos</b> átomos de nitrógeno. Ajusta el <b>número de coordinación</b> del cobalto.¦Cada en aporta 2 átomos N donadores: 2 × 2 = 4, más 2 Cl⁻ da 6, un octaedro. Contar 4 ligandos en lugar de 6 átomos donadores es el error habitual.
3¦La prueba de plata de Werner¦El cobalto tiene número de coordinación <b>6</b> en <b>CoCl₃·5NH₃</b>. Un mol de este compuesto se trata con <b>exceso de AgNO₃</b>. Solo precipitan los iones cloruro que están fuera de la esfera de coordinación. ¿Cuántos moles de <b>AgCl</b> se forman?¦Los 5 NH₃ y 1 Cl ocupan los 6 lugares, así que la fórmula es [Co(NH₃)₅Cl]Cl₂. Solo reaccionan los 2 Cl⁻ iónicos de fuera, dando 2 mol de AgCl. CoCl₃·6NH₃ da 3 mol y CoCl₃·4NH₃ da 1 mol.
4¦Momento magnético¦El complejo <b>[Cr(NH₃)₆]³⁺</b> tiene un momento magnético medido de <b>3.87 BM</b>. Con la fórmula de solo espín <b>μ = √(n(n + 2))</b>, ajusta <b>n</b>, el número de electrones desapareados.¦μ = √(3 × 5) = √15 ≈ 3.87 BM, así que n = 3. Cr³⁺ es 3d³: sus 3 electrones ocupan de uno en uno los tres orbitales t₂g con espines paralelos (regla de Hund).
5¦¿Campo fuerte o débil?¦CN⁻ es un ligando de <b>campo fuerte</b> y F⁻ uno de <b>campo débil</b>. ¿Cuáles son los estados de espín de <b>[Fe(CN)₆]⁴⁻</b> (Fe²⁺, 3d⁶) y de <b>[FeF₆]³⁻</b> (Fe³⁺, 3d⁵), en ese orden?¦El Δₒ grande con CN⁻ hace que los 6 electrones se apareen en t₂g (t₂g⁶, 0 desapareados, diamagnético). El Δₒ pequeño con F⁻ deja que los 5 electrones se repartan como t₂g³eg² (5 desapareados, μ ≈ 5.92 BM).
6¦¿Cis o trans?¦En el complejo octaédrico <b>[Co(NH₃)₄Cl₂]⁺</b> (tipo [MA₄B₂]), ¿cuántos <b>isómeros geométricos</b> hay y cómo se llaman?¦Pon un Cl arriba. El segundo Cl está al lado (lugares 2 a 5, todos iguales al girar: cis, 90°) o enfrente (lugar 6: trans, 180°), así que hay 2 isómeros. fac y mer corresponden a [MA₃B₃].
`);
LABELS('es', `
oxidation state of Fe¦estado de oxidación del Fe
coordination number¦número de coordinación
moles of AgCl¦moles de AgCl
unpaired electrons¦electrones desapareados
charges balance!¦¡las cargas cuadran!
must equal the ion charge, −3¦debe igualar la carga del ion, −3
donor atoms counted¦átomos donadores contados
only 6 atoms touch the cobalt!¦¡solo 6 átomos tocan el cobalto!
excess AgNO₃¦exceso de AgNO₃
white AgCl¦AgCl blanco
measured¦medido
Cr³⁺ has only 3 d electrons!¦¡Cr³⁺ solo tiene 3 electrones d!
large Δₒ¦Δₒ grande
small Δₒ¦Δₒ pequeño
where can the second B go?¦¿dónde puede ir el segundo B?
low-spin · high-spin¦bajo espín · alto espín
high-spin · low-spin¦alto espín · bajo espín
both high-spin¦ambos de alto espín
both low-spin¦ambos de bajo espín
1 · no isomers¦1 · sin isómeros
2 · cis and trans¦2 · cis y trans
2 · fac and mer¦2 · fac y mer
3 · cis, trans, fac¦3 · cis, trans y fac
`);
