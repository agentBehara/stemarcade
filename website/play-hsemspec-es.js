/* High-school physics game hsemspec (Spectrum Explorer, topic H49): play-screen text in Spanish. */
PLAY('es', `
@hsemspec
h¦Pasa los MHz a Hz antes de usar λ = c/f. Una longitud de onda larga significa una frecuencia baja y una energía de fotón baja. Para B₀, divide E₀ entre 3 × 10⁸ y pasa los teslas a nanoteslas (1 nT = 10⁻⁹ T).
1¦Longitud de onda en FM¦Una emisora de radio FM emite a <b>100 MHz</b>. Las ondas de radio viajan a la velocidad de la luz, <b>c = 3 × 10⁸ m/s</b>. Ajusta la longitud de onda de sus ondas.¦100 MHz = 1 × 10⁸ Hz, así que λ = c/f = 3 × 10⁸ ÷ 1 × 10⁸ = 3 m. Por eso las antenas de FM miden alrededor de un metro, una fracción de la longitud de onda.
2¦Ordena el espectro¦Siete tipos de onda electromagnética están mezclados. ¿Qué lista los ordena desde la <b>longitud de onda más larga</b> hasta la <b>más corta</b>?¦La longitud de onda baja desde las ondas de radio (metros o más) pasando por las microondas, el infrarrojo, la luz visible (400–700 nm), el UV y los rayos X hasta los rayos gamma (por debajo de unos 10 pm). La frecuencia sube en el mismo orden porque f = c/λ, así que la lista A va al revés: de la longitud de onda más corta (frecuencia más alta) a la más larga.
3¦Ondas en acción¦Cada aparato del dibujo usa un tipo de onda electromagnética. ¿Qué lista nombra las ondas que usan <b>1</b> el mando de la tele, <b>2</b> el escáner de equipaje del aeropuerto, <b>3</b> la lámpara germicida y <b>4</b> el horno de microondas, en ese orden?¦El mando de la tele emite destellos infrarrojos que el ojo no ve; los rayos X atraviesan una maleta pero los frenan el metal y los objetos densos; el UV cerca de 254 nm rompe el ADN de los gérmenes; las microondas de unos 12 cm agitan las moléculas de agua de la comida, y el radar también usa microondas.
4¦Energía del fotón¦Un LED rojo anaranjado emite luz de longitud de onda <b>620 nm</b>. Usa E = hf = hc/λ, o el atajo <b>E (eV) = 1240 / λ (nm)</b>, y ajusta la energía de un fotón.¦E = 1240 ÷ 620 = 2.0 eV, unos 3.2 × 10⁻¹⁹ J. La luz azul cerca de 413 nm da 3.0 eV, así que una longitud de onda más corta significa más energía en cada fotón.
5¦Campos compañeros¦En una onda de radio el campo eléctrico oscila hasta <b>E₀ = 12 V/m</b>. El campo magnético oscila con él, en ángulo recto. Usando <b>E₀ = c B₀</b>, ajusta el campo magnético máximo B₀ en nanoteslas.¦B₀ = E₀/c = 12 ÷ (3 × 10⁸) = 4 × 10⁻⁸ T = 40 nT. El campo magnético es diminuto en teslas, pero lleva exactamente tanta energía como el campo eléctrico.
6¦Corriente en el hueco¦Un condensador se carga con una corriente constante de <b>2 A</b> en sus cables. Ninguna carga cruza el hueco entre las placas, pero el campo eléctrico allí sigue creciendo. ¿Cuál es la <b>corriente de desplazamiento</b> I_d = ε₀ dΦ_E/dt en el hueco?¦La carga de las placas crece a 2 A, así que el flujo eléctrico crece al mismo ritmo y ε₀ dΦ_E/dt = 2 A. La corriente de desplazamiento de Maxwell continúa la corriente a través del hueco, así que el hueco está rodeado por un campo magnético igual que el cable.
`);
LABELS('es', `
wavelength λ (m)¦longitud de onda λ (m)
photon energy E (eV)¦energía del fotón E (eV)
magnetic field B₀ (nT)¦campo magnético B₀ (nT)
radio¦radio
microwave¦microondas
infrared¦infrarrojo
visible¦visible
UV¦UV
X-rays¦Rayos X
gamma¦gamma
longer wavelength¦longitud de onda más larga
shorter wavelength¦longitud de onda más corta
TV remote¦mando de la tele
baggage scanner¦escáner de equipaje
germicidal lamp¦lámpara germicida
microwave oven¦horno de microondas
scale¦escala
gamma > X-ray > UV > visible > infrared > microwave > radio¦gamma > Rayos X > UV > visible > infrarrojo > microondas > radio
radio > infrared > microwave > visible > UV > X-ray > gamma¦radio > infrarrojo > microondas > visible > UV > Rayos X > gamma
radio > microwave > infrared > visible > UV > X-ray > gamma¦radio > microondas > infrarrojo > visible > UV > Rayos X > gamma
microwave > radio > infrared > visible > X-ray > UV > gamma¦microondas > radio > infrarrojo > visible > Rayos X > UV > gamma
radio waves, X-rays, ultraviolet, microwaves¦ondas de radio, rayos X, ultravioleta, microondas
infrared, ultraviolet, X-rays, microwaves¦infrarrojo, ultravioleta, rayos X, microondas
microwaves, X-rays, ultraviolet, infrared¦microondas, rayos X, ultravioleta, infrarrojo
infrared, X-rays, ultraviolet, microwaves¦infrarrojo, rayos X, ultravioleta, microondas
`);
