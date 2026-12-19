/* High-school biology game b12dna (H222, DNA to protein): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@b12dna
h¦Empareja cada base con su compañera y recuerda que el ARN usa U en lugar de T. Cuenta los enlaces par a par. Para una proteína, divide las bases entre 3 y recuerda que el codón de parada no añade aminoácido.
1¦Hebra compañera¦Una hebra de una molécula de ADN dice <b>5′-ATGCCA-3′</b>. ¿Qué secuencia tiene su hebra compañera, escrita de 3′ a 5′?¦A se empareja con T y G con C, así que A T G C C A se empareja con T A C G G T, en sentido 3′ a 5′. La U solo aparece en el ARN, nunca en el ADN.
2¦Puentes de hidrógeno¦Un tramo de ADN de <b>100</b> pares de bases tiene <b>40 pares A–T</b> y <b>60 pares G–C</b>. Cada par A–T se une con <b>2</b> puentes de hidrógeno y cada par G–C con <b>3</b>. ¿Cuántos puentes de hidrógeno mantienen unido el tramo?¦Puentes = 40 × 2 + 60 × 3 = 80 + 180 = 260. El ADN rico en pares G–C está más unido y necesita más calor para separarse.
3¦Copias del ADN¦Una molécula de ADN se copia una vez. ¿Qué contiene <b>cada una</b> de las dos moléculas nuevas?¦La hélice se abre y cada hebra vieja sirve de molde para una compañera nueva, así que cada molécula nueva tiene una hebra vieja y una nueva. Es la replicación semiconservativa.
4¦Pesado y ligero¦Bacterias cultivadas con nitrógeno pesado (<b>¹⁵N</b>) tienen ADN pesado. Se pasan a nitrógeno ligero (<b>¹⁴N</b>) y se dividen una vez por generación. Tras 1 generación todo el ADN es híbrido (mitad pesado, mitad ligero). Tras <b>3</b> generaciones, ¿qué porcentaje de las moléculas de ADN son híbridas?¦Las 2 hebras pesadas originales nunca se pierden; cada una queda en una molécula híbrida. Tras 3 generaciones hay 2³ = 8 moléculas, así que 2 ÷ 8 = 25 % son híbridas y el otro 75 % son ligeras.
5¦Escribe el mensaje¦La ARN polimerasa lee la hebra molde <b>3′-TACGGATTC-5′</b>. ¿Qué ARNm fabrica, escrito de 5′ a 3′?¦Cada base se empareja con el molde: T → A, A → U, C → G, G → C, así que el ARNm es A U G C C U A A G. Empieza por AUG, el codón de inicio, y el ARN lleva U donde el ADN tendría T.
6¦Cuenta la proteína¦La parte codificante de un ARNm va del codón de inicio AUG al codón de parada UAA, con <b>912</b> bases en total (contando el de parada). ¿Cuántos aminoácidos tiene la proteína que codifica?¦912 ÷ 3 = 304 codones. El codón de parada no añade aminoácido, así que la proteína tiene 304 − 1 = 303 aminoácidos.
7¦Lee la tabla¦Usa la tabla de codones para traducir el ARNm <b>AUG GCU UGG UAA</b>.¦AUG = Met (inicio), GCU = Ala, UGG = Trp, y UAA es un codón de parada, así que la cadena es Met – Ala – Trp. Leer en cambio las bases compañeras del ADN (UAC, CGA, ACC) da una cadena equivocada.
8¦Una base perdida¦Cerca del inicio de un gen <b>se pierde una base</b>. ¿Por qué esto suele dañar la proteína mucho más que cambiar una base por otra?¦Los codones se leen de tres en tres desde el inicio. Perder una base desplaza el marco de lectura, así que todos los codones siguientes se leen mal y a menudo aparece pronto un codón de parada. Un cambio afecta como mucho a un codón, y a veces a ninguno.
`);
LABELS('es', `
hydrogen bonds¦puentes de hidrógeno
hybrid molecules (%)¦moléculas híbridas (%)
amino acids¦aminoácidos
generation¦generación
heavy¦pesado
hybrid¦híbrido
light¦ligero
template strand¦hebra molde
bases¦bases
codon¦codón
amino acid¦aminoácido
stop¦parada
start¦inicio
3′ U A C G G U 5′¦3′ U A C G G U 5′
3′ T A C G G T 5′¦3′ T A C G G T 5′
3′ A T G C C A 5′¦3′ A T G C C A 5′
3′ G C A T T G 5′¦3′ G C A T T G 5′
Two new strands, the old pair kept whole¦Dos hebras nuevas; el par viejo sigue entero
One old strand and one new strand¦Una hebra vieja y una hebra nueva
Two old strands, rebuilt in place¦Dos hebras viejas, rehechas en su sitio
Old and new bits mixed in each strand¦Trozos viejos y nuevos mezclados en cada hebra
5′ A T G C C T A A G 3′¦5′ A T G C C T A A G 3′
5′ U A C G G A U U C 3′¦5′ U A C G G A U U C 3′
5′ A U G C C U A A G 3′¦5′ A U G C C U A A G 3′
5′ C U U A G G C A U 3′¦5′ C U U A G G C A U 3′
Met – Gly – Trp, then stop¦Met – Gly – Trp, luego parada
Tyr – Arg – Thr, then stop¦Tyr – Arg – Thr, luego parada
Met – Ala – Trp, then stop¦Met – Ala – Trp, luego parada
Met – Ala – Trp – Leu, then stop¦Met – Ala – Trp – Leu, luego parada
It removes just one amino acid¦Quita solo un aminoácido
It shifts every codon after it¦Desplaza los codones siguientes
It turns that DNA into RNA¦Convierte ese ADN en ARN
It makes the gene be copied twice¦Hace que el gen se copie dos veces
`);
