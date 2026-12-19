/* Physics game hscone (H82, the uphill double cone): play-screen text in Spanish. */
PLAY('es', `
@hscone
h¦Sigue el centro de gravedad, no los rieles: suma la subida de los rieles y el cambio del radio de contacto. Pasa los cm a m antes de usar ΔU = mgΔh.
1¦¿Dónde está el CG?¦El doble cono son dos conos iguales unidos por sus bases, así que es <b>simétrico</b> respecto a su eje largo y respecto a su mitad. ¿Dónde está su <b>centro de gravedad</b>?¦El CG de un cuerpo simétrico está en cada eje y plano de simetría. El eje largo y el plano medio se cortan en el centro, así que el CG está en el eje, en la mitad (dentro del sólido).
2¦Modelo sencillo¦Mientras el cono rueda, la parte alta de los rieles bajo él sube <b>1 cm</b>, pero los rieles se separan y tocan el cono donde su radio es <b>3 cm</b> menor. El CG está un radio de contacto por encima de los rieles. ¿Cuánto cambia la altura del CG? (negativo = baja)¦Altura del CG = altura del riel + radio de contacto, así que el cambio es +1 − 3 = −2 cm: el CG baja 2 cm aunque los rieles suben.
3¦Dos posiciones¦El cono tiene radio <b>6 cm</b> en su mitad y se adelgaza <b>0.4 cm</b> por cada cm desde la mitad (tan γ = 0.4). Al principio los rieles están a <b>5 cm</b> de la línea central y a <b>10 cm</b> de altura; más adelante están a <b>10 cm</b> del centro y a <b>11 cm</b> de altura. ¿Cuánto cambia la altura del CG?¦Inicio: r = 6 − 0.4 × 5 = 4 cm, CG = 10 + 4 = 14 cm. Más adelante: r = 6 − 0.4 × 10 = 2 cm, CG = 11 + 2 = 13 cm. Cambio = 13 − 14 = −1 cm: el CG baja 1 cm.
4¦Revisión de energía¦Un doble cono de masa <b>0.5 kg</b> rueda del extremo estrecho al extremo ancho de una vía en V, y su CG baja <b>3 cm</b>. Halla el cambio de su energía potencial, <b>ΔU = mgΔh</b> (g = 10 m/s²), en julios.¦Δh = −3 cm = −0.03 m, así que ΔU = 0.5 × 10 × (−0.03) = −0.15 J. La energía potencial baja: el cono va hacia menor energía, y los 0.15 J se vuelven energía cinética (que luego se pierde por rozamiento).
5¦Límite de pendiente¦Los rieles se abren con <b>tan β = 0.25</b> y los lados del cono tienen <b>tan γ = 0.4</b>. El CG baja solo mientras <b>tan α < tan β · tan γ</b>. ¿Cuál es la pendiente de riel tan α más empinada con la que el cono aún rueda «cuesta arriba»?¦tan β · tan γ = 0.25 × 0.4 = 0.1. Con cualquier pendiente de riel con tan α menor que 0.1 el CG baja, así que el cono sube por los rieles; con más pendiente el CG sube y el cono vuelve a bajar.
6¦¿Energía gratis?¦Se suelta el cono en el extremo <b>estrecho y bajo</b> de la vía en V. ¿Hacia dónde rueda, y por qué <b>no</b> es una máquina de movimiento perpetuo?¦Su CG baja a medida que los rieles se abren (2 cm en el modelo sencillo), así que rueda hacia el extremo ancho y alto y convierte energía potencial en movimiento. Cuando el CG está en su punto más bajo se para: no se crea energía, así que no puede moverse para siempre.
7¦Cambia a un cilindro¦Se pone un <b>cilindro</b> de la misma masa en el medio de la misma vía en V. ¿Hacia dónde rueda?¦Un cilindro toca los dos rieles con el mismo radio esté donde esté, así que su CG siempre queda un radio por encima de los rieles. Los rieles suben hacia el extremo ancho, así que su CG está más bajo en el extremo estrecho y bajo, y rueda hacia allí.
8¦Lugar de reposo¦En el extremo ancho y alto el cono se detiene contra dos topes pequeños. Si lo empujas un poco hacia el extremo estrecho, vuelve rodando a los topes cada vez. ¿Por qué es un lugar de reposo <b>estable</b>?¦Un cuerpo está en equilibrio estable donde su energía potencial, y por tanto su CG, es mínima: cualquier pequeño empujón eleva el CG y la gravedad lo devuelve. Aquí el cono se ha hundido al máximo entre los rieles, así que su CG está en lo más bajo.
`);
LABELS('es', `
narrow, low end¦extremo estrecho y bajo
wide, high end¦extremo ancho y alto
along the track¦a lo largo de la vía
height¦altura
rail top¦altura del riel
rail slope¦pendiente del riel
change in CG height (cm)¦cambio de altura del CG (cm)
energy change ΔU (J)¦cambio de energía ΔU (J)
rail slope tan α¦pendiente del riel tan α
At the tip of one cone¦En la punta de un cono
Where it touches the rails¦Donde toca los rieles
On the axis, at the middle¦En el eje, en la mitad
On the rim of the middle circle¦En el borde del círculo central
Up; it gains energy from the rails¦Sube; gana energía de los rieles
Up; its CG goes down as it rolls¦Sube; su CG baja al rodar
Down; things always roll downhill¦Baja; todo rueda cuesta abajo
Up; and it keeps going for ever¦Sube; y sigue así para siempre
Up, just like the double cone¦Sube, igual que el doble cono
Up, and faster than the cone¦Sube, y más rápido que el cono
Down: its radius is the same everywhere¦Baja: su radio es igual en todas partes
It stays exactly where it is¦Se queda justo donde está
Its CG is highest there¦Ahí su CG está más alto
Its CG is lowest there¦Ahí su CG está más bajo
The rails are highest there¦Ahí los rieles están más altos
Friction is largest there¦Ahí el rozamiento es mayor
`);
