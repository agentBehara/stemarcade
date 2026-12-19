/* High-school physics game hsnuke (H48, nuclei): play-screen text in Spanish. */
PLAY('es', `
@hsnuke
h¦Mantén las masas en u con tres decimales hasta el último paso y luego multiplica por 931 para obtener MeV. Para comparar lo fuertemente ligados que están los núcleos, divide la energía de enlace entre A. En una cadena de desintegración, sigue A y Z por separado.
1¦Tamaños nucleares¦El radio de un núcleo crece como <b>R = R₀A^(1/3)</b>. ¿Cuál es la razón entre el radio de un núcleo de <b>cinc-64</b> y el de un núcleo de <b>aluminio-27</b>?¦R crece como la raíz cúbica de A: ∛64 = 4 y ∛27 = 3, así que los radios están en la razón 4 : 3. La razón 64 : 27 corresponde a los volúmenes, porque todos los núcleos tienen aproximadamente la misma densidad.
2¦Masa perdida¦El helio-4 tiene <b>2 protones</b> y <b>2 neutrones</b>, con m_p = <b>1.007 u</b>, m_n = <b>1.009 u</b> y masa del núcleo M = <b>4.002 u</b>. Halla el <b>defecto de masa</b> Δm = Z m_p + N m_n − M.¦Los nucleones separados tienen 2 × 1.007 + 2 × 1.009 = 2.014 + 2.018 = 4.032 u. Δm = 4.032 − 4.002 = 0.030 u: el núcleo ligado es más ligero que sus partes.
3¦La energía del Sol¦En el centro del Sol, los nucleones acaban unidos en helio-4 con un defecto de masa de <b>Δm = 0.030 u</b>. Usando <b>1 u = 931 MeV</b>, ¿cuál es la <b>energía de enlace</b> del helio-4, redondeada al MeV?¦Energía de enlace = Δm × 931 = 0.030 × 931 = 27.93 ≈ 28 MeV. Son unos 7 MeV por cada uno de los 4 nucleones, millones de veces más que la energía de un enlace químico.
4¦El más ligado¦Energías de enlace totales: <b>He-4</b> 28 MeV, <b>O-16</b> 128 MeV, <b>Fe-56</b> 492 MeV, <b>U-238</b> 1802 MeV. ¿Qué núcleo tiene la <b>mayor energía de enlace por nucleón</b> y, por tanto, es el más estable?¦Divide entre A: 28 ÷ 4 = 7.0, 128 ÷ 16 = 8.0, 492 ÷ 56 ≈ 8.8 y 1802 ÷ 238 ≈ 7.6 MeV. El hierro-56 está cerca del pico de la curva; el uranio tiene la mayor energía de enlace total, pero menos por nucleón.
5¦Cadena de desintegración¦Un núcleo de <b>uranio-238</b> (Z = 92) emite una <b>partícula α</b> y después el nuevo núcleo emite una <b>partícula β⁻</b>. ¿Cuál es el <b>número atómico Z</b> del núcleo final?¦La partícula α se lleva 2 protones y 2 neutrones: A = 238 − 4 = 234 y Z = 92 − 2 = 90 (torio). En la desintegración β⁻ un neutrón se convierte en protón, así que A sigue siendo 234 y Z = 90 + 1 = 91 (protactinio).
6¦Dividir el uranio¦En un reactor, un neutrón divide un núcleo de <b>uranio-235</b> en bario, criptón y <b>3 neutrones</b>. Masa total: <b>236.05 u</b> antes y <b>235.85 u</b> después. ¿Cuánta <b>energía</b> se libera, redondeada al MeV?¦Masa perdida = 236.05 − 235.85 = 0.20 u. E = 0.20 × 931 = 186.2 ≈ 186 MeV por cada fisión; en el reactor se convierte en calor que hierve agua para mover una turbina.
`);
LABELS('es', `
Helium-4¦Helio-4
Oxygen-16¦Oxígeno-16
Iron-56¦Hierro-56
Uranium-238¦Uranio-238
mass defect Δm (u)¦defecto de masa Δm (u)
binding energy (MeV)¦energía de enlace (MeV)
atomic number Z¦número atómico Z
energy released (MeV)¦energía liberada (MeV)
proton¦protón
neutron¦neutrón
aluminium-27¦aluminio-27
zinc-64¦cinc-64
drawings not to scale¦dibujos sin escala
separate nucleons¦nucleones separados
bind¦se unen
helium-4 nucleus¦núcleo de helio-4
missing mass¦masa perdida
helium-4 forms in the core¦en el centro se forma helio-4
helium-4¦helio-4
per nucleon¦por nucleón
mass number A¦número másico A
BE per nucleon (MeV)¦energía de enlace por nucleón (MeV)
fusion¦fusión
fission¦fisión
nucleus¦núcleo
total BE (MeV)¦energía de enlace total (MeV)
daughter¦núcleo hijo
final nucleus¦núcleo final
start¦inicio
reactor core¦núcleo del reactor
fuel rods¦barras de combustible
control rods¦barras de control
uranium-235¦uranio-235
barium¦bario
krypton¦criptón
before¦antes
after¦después
`);
