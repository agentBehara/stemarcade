/* High-school physics game hsgauge (H55, radiation thickness gauge): play-screen text in Spanish. */
PLAY('es', `
@hsgauge
h¦Pregúntate cuánto cambia el ritmo de cuentas cuando la hoja se hace un poco más gruesa. Si cae a cero, o casi no cambia, esa fuente no puede medir el espesor.
1¦Elige la fuente¦La fábrica hace papel de copia de unos <b>0.1 mm</b> de grosor. ¿Qué fuente puede controlar el espesor?¦El papel detiene por completo las α, así que su contador marca 0 sea cual sea el espesor. La γ apenas nota el papel. La β se absorbe en parte, así que su ritmo de cuentas cambia cuando cambia el espesor.
2¦Leer el registro¦Durante unos segundos el ritmo de cuentas β baja de <b>596 000</b> por segundo a unas <b>560 000</b> por segundo. ¿Qué ocurrió?¦Una hoja más gruesa absorbe más partículas β, así que llegan menos al contador. Un papel más fino haría subir las cuentas; la fuente decae demasiado despacio para cambiar en segundos.
3¦Usa la calibración¦Sin papel el contador β marca <b>600 000</b>/s, y cada <b>0.1 mm</b> de papel lo baja en <b>4 000</b>/s. Ahora marca <b>592 000</b>/s. Ajusta el espesor del papel.¦La bajada es 600 000 − 592 000 = 8 000 /s, que es 2 × 4 000, así que el papel mide 2 × 0.1 = 0.2 mm: el doble de lo que debería.
4¦Semivida de la fuente¦El medidor usa estroncio-90, semivida <b>29 años</b>. La empresa la cambia cuando su ritmo de cuentas baja a <b>la cuarta parte</b>. ¿Después de cuántos años?¦Un cuarto es ½ × ½: dos semividas. 2 × 29 = 58 años. Una semivida larga mantiene estable el ritmo de cuentas día a día, así que el medidor solo ve cambios en el papel.
5¦¿Por qué no γ?¦¿Por qué una <b>fuente γ</b> no sirve para controlar papel?¦Pasar de 0.1 mm a 0.3 mm de papel cambia las cuentas γ solo en unas decenas de 600 000: se pierden en la dispersión aleatoria. Un medidor necesita unas cuentas que cambien claramente con el espesor.
6¦Acería¦Una acería lamina chapas de unos <b>5 mm</b> de grosor. ¿Qué fuente debe usar su medidor?¦5 mm de acero detienen por completo α y β, así que sus contadores marcan 0. La γ se absorbe en parte, así que sus cuentas bajan al engrosar el acero: justo lo que necesita un medidor.
`);
LABELS('es', `
α source¦fuente α
β source¦fuente β
γ source¦fuente γ
copy paper, 0.1 mm thick¦papel de copia, 0.1 mm de grosor
β count rate, last minute¦cuentas β, último minuto
calibration: β count rate against paper thickness¦calibración: cuentas β frente al espesor del papel
thickness (mm)¦espesor (mm)
reading¦lectura
sheet, edge on¦hoja, vista de canto
strontium-90 source, half-life 29 years¦fuente de estroncio-90, semivida 29 años
years¦años
γ source under thin and thick paper¦fuente γ bajo papel fino y grueso
steel plate, 5 mm thick¦chapa de acero, 5 mm de grosor
Any of them¦Cualquiera
The paper got thicker¦El papel se hizo más grueso
The paper got thinner¦El papel se hizo más fino
The source suddenly lost half its atoms¦La fuente perdió de golpe la mitad de sus átomos
The paper stopped moving¦El papel se detuvo
Count barely changes: γ passes through¦Las cuentas casi no cambian: la γ atraviesa
Paper stops γ completely¦El papel detiene la γ por completo
Counters cannot detect γ¦Los contadores no detectan la γ
γ makes the paper radioactive¦La γ vuelve radiactivo el papel
None: radiation cannot pass steel¦Ninguna: la radiación no atraviesa el acero
`);
