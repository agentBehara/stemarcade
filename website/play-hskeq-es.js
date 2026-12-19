/* Equilibrium Tank (hskeq): play-screen text in Spanish. */
PLAY('es', `
@hskeq
h¦Escribe K como productos sobre reactivos, cada uno elevado a su coeficiente. Compara Q con K: si Q es mayor, va hacia atrás; si Q es menor, va hacia adelante. Usa potencias de diez para los logaritmos y, para AB₂, recuerda que Ksp = 4s³.
1¦Halla Kc¦Se encierran hidrógeno e yodo en un tanque caliente: H₂ + I₂ ⇌ 2HI. En el equilibrio [H₂] = <b>0.10 M</b>, [I₂] = <b>0.20 M</b> y [HI] = <b>1.0 M</b>. Ajusta Kc para que la balanza quede nivelada, usando Kc = [HI]² ÷ ([H₂][I₂]).¦Kc = 1.0² ÷ (0.10 × 0.20) = 1.0 ÷ 0.020 = 50. [HI] va al cuadrado porque la ecuación forma 2 mol de HI.
2¦De Kc a Kp¦El N₂O₄ incoloro se separa en NO₂ marrón: N₂O₄(g) ⇌ 2NO₂(g), con Kc = <b>0.0040</b> a una temperatura en la que RT = <b>25 L·atm/mol</b>. Usa Kp = Kc(RT)^Δn. ¿Cuánto vale Kp?¦Δn = 2 − 1 = +1 (moles de gas a la derecha menos a la izquierda), así que Kp = 0.0040 × 25 = 0.10. Tomar Δn = −1 da 0.00016, y con Δn = 0 Kp sería igual a Kc.
3¦¿Q o K?¦A 250 °C, PCl₅ ⇌ PCl₃ + Cl₂ tiene K = <b>0.040</b>. Un tanque se llena con [PCl₅] = <b>0.50 M</b>, [PCl₃] = <b>0.20 M</b> y [Cl₂] = <b>0.20 M</b>. Calcula Q. ¿Hacia dónde va la reacción?¦Q = (0.20 × 0.20) ÷ 0.50 = 0.080, mayor que K = 0.040. Hay demasiado producto, así que la reacción va hacia atrás y forma PCl₅ hasta que Q baja a K.
4¦pH de un ácido débil¦Una disolución <b>0.010 M</b> de un ácido débil HA tiene Ka = <b>1.0 × 10⁻⁶</b>. Ajusta la lectura del pH-metro, usando pH = ½(pKa − log C).¦pKa = −log(1.0 × 10⁻⁶) = 6 y log 0.010 = −2, así que pH = ½(6 + 2) = 4. Solo alrededor del 1% de las moléculas de ácido ceden su H⁺.
5¦pH de un tampón¦Un tampón de ácido acético tiene [CH₃COOH] = <b>0.10 M</b> y [CH₃COO⁻] = <b>0.20 M</b> procedente del acetato de sodio, y pKa = <b>4.76</b>. Ajusta el pH-metro, usando pH = pKa + log([sal] ÷ [ácido]) y log 2 = 0.30.¦[sal] ÷ [ácido] = 0.20 ÷ 0.10 = 2, así que pH = 4.76 + log 2 = 4.76 + 0.30 = 5.06. Más sal que ácido deja el pH por encima del pKa.
6¦Disolución saturada¦En el fondo de una disolución saturada hay MX₂ sólido: MX₂(s) ⇌ M²⁺ + 2X⁻, con Ksp = <b>4.0 × 10⁻¹²</b>. Ajusta la solubilidad molar s, usando Ksp = s × (2s)² = 4s³.¦s³ = Ksp ÷ 4 = 1.0 × 10⁻¹², así que s = ∛(1.0 × 10⁻¹²) = 1.0 × 10⁻⁴ M. Para una sal AB usarías s = √Ksp, y olvidar el 4 da unos 1.6 × 10⁻⁴ M.
`);
LABELS('es', `
Kc value¦valor de Kc
pH reading¦lectura de pH
solubility s (10⁻⁴ M)¦solubilidad s (10⁻⁴ M)
Forward (to the right)¦Hacia adelante (a la derecha)
Backward (to the left)¦Hacia atrás (a la izquierda)
No net change¦Sin cambio neto
It depends on the volume¦Depende del volumen
solid¦sólido
salt¦sal
acid¦ácido
`);
