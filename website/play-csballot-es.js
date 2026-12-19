/* Real-world game csballot (H142, Career Case File: ranked ballots): play-screen text in Spanish. Fictional candidates only. */
PLAY('es', `
@csballot
h¦Suma cada traspaso al total anterior del candidato. Para un porcentaje en una ronda posterior, divide entre las papeletas que siguen contando, no entre todas las papeletas.
1¦Expediente: el primer recuento¦<b>Expediente:</b> un escaño del concejo municipal. Eres el <b>responsable electoral</b>. Los votantes ordenaron a tres candidatos ficticios, Turquesa, Ámbar y Violeta, en <b>1000</b> papeletas. Primeras preferencias: Turquesa <b>400</b>, Ámbar <b>320</b>, Violeta <b>280</b>. ¿Qué porcentaje de las primeras preferencias obtuvo Turquesa?¦porcentaje = 400 ÷ 1000 × 100 % = 40 %. Ámbar tiene 320 ÷ 1000 = 32 % y Violeta 280 ÷ 1000 = 28 %; juntos 40 + 32 + 28 = 100 %.
2¦¿Hay mayoría?¦Tras el primer recuento: Turquesa <b>400</b>, Ámbar <b>320</b>, Violeta <b>280</b>, de <b>1000</b> papeletas. Con las reglas del voto por orden de preferencia, ¿tiene alguien mayoría y qué pasa después?¦Una mayoría de 1000 es más de 500, o sea al menos 501. Los 400 de Turquesa son lo máximo, pero no una mayoría. Quien va último, Violeta con 280, queda eliminado y esas papeletas pasan a su siguiente preferencia.
3¦Traspaso a Ámbar¦Violeta queda eliminado. Cada una de las <b>280</b> papeletas de Violeta cuenta ahora para su siguiente preferencia: <b>180</b> ponen a Ámbar después, <b>70</b> ponen a Turquesa después y <b>30</b> no ordenan a nadie más. Ámbar tenía <b>320</b>. Fija el total de Ámbar en la ronda 2.¦Ámbar conserva sus 320 primeras preferencias y gana las 180 papeletas traspasadas: 320 + 180 = 500. Comprobación: 180 + 70 + 30 = 280, todas las papeletas de Violeta.
4¦Traspaso a Turquesa¦Ámbar tiene ahora <b>500</b>. Turquesa tenía <b>400</b> primeras preferencias y recibe las <b>70</b> papeletas traspasadas que ponen a Turquesa después. Fija el total de Turquesa en la ronda 2.¦400 + 70 = 470. Las 30 papeletas sin siguiente preferencia quedan agotadas: se guardan en el registro, pero ya no cuentan para nadie.
5¦La ronda final¦Ronda 2: Ámbar <b>500</b>, Turquesa <b>470</b>. Las <b>30</b> papeletas agotadas ya no cuentan, así que siguen contando <b>970</b> papeletas. Fija el porcentaje de Ámbar sobre las papeletas que siguen contando, con un decimal.¦500 ÷ 970 × 100 % ≈ 51.5 %, más de la mitad, así que Ámbar tiene mayoría y gana. Turquesa tiene 470 ÷ 970 × 100 % ≈ 48.5 %, y 51.5 + 48.5 = 100.
6¦Recuento por mayoría simple¦Ahora cuenta las mismas papeletas por <b>mayoría simple</b> (gana el primero): solo se cuenta la <b>primera preferencia</b> de cada papeleta, una vez. Primeras preferencias: Turquesa <b>400</b>, Ámbar <b>320</b>, Violeta <b>280</b>. ¿Quién gana?¦La mayoría simple da el escaño a quien tiene más primeras preferencias: Turquesa con 400, aunque solo es el 40 %, menos de la mitad. El voto por orden de preferencia eligió a Ámbar, así que las mismas 1000 papeletas dan ganadores distintos con reglas distintas.
7¦El equilibrio¦Compara las dos reglas. ¿Qué asegura un recuento por orden de preferencia que un recuento por mayoría simple no asegura?¦El voto por orden de preferencia sigue eliminando hasta que un candidato tiene más de la mitad de las papeletas que siguen contando, como Ámbar con 500 de 970; 500 de las 1000 papeletas es justo la mitad, no más. La mayoría simple solo necesita más votos que nadie, lo que puede ser menos de la mitad, como los 400 de 1000 de Turquesa. Quienes defienden la mayoría simple valoran su sencillez y un único recuento fácil de comprobar; ambas reglas se usan en elecciones reales.
8¦La lección: un voto dividido¦Supón que Ámbar y Violeta se ven como <b>parecidos</b> y que juntos fueron la primera preferencia de <b>600</b> votantes, pero por mayoría simple Turquesa va primero con <b>400</b>. ¿Por qué dos candidatos parecidos pueden «dividir» el voto por mayoría simple?¦Con una sola marca por papeleta, los votantes a quienes les gusta cualquiera de dos candidatos parecidos se reparten entre ellos (320 y 280), así que otro candidato puede ir primero con 400 aunque 600 votantes preferían a uno de los dos. El voto por orden de preferencia deja que una papeleta pase a su siguiente preferencia y una segunda vuelta hace otra votación; la mayoría simple mantiene un único recuento sencillo. Cada regla tiene sus ventajas y desventajas.
`);
LABELS('es', `
Teal first-choice share (%)¦% de primeras preferencias de Turquesa
Amber round-2 total¦total de Ámbar en la ronda 2
Teal round-2 total¦total de Turquesa en la ronda 2
Amber round-2 share (%)¦% de Ámbar en la ronda 2
Teal¦Turquesa
Amber¦Ámbar
Violet¦Violeta
ballots¦papeletas
no next choice¦sin siguiente preferencia
still counting¦siguen contando
plurality¦mayoría simple
ranked choice¦orden de preferencia
Yes: Teal has the most votes¦Sí: Turquesa tiene más votos
Yes: Teal and Amber share it¦Sí: Turquesa y Ámbar la comparten
No: eliminate Violet, the lowest¦No: se elimina a Violeta, el último
No: eliminate Teal, the leader¦No: se elimina a Turquesa, el primero
Teal: the most first choices¦Turquesa: más primeras opciones
Amber: the ranked-choice winner¦Ámbar: ganador por preferencias
Violet: the fewest votes against¦Violeta: menos votos en contra
No one: nobody has over half¦Nadie: nadie supera la mitad
A majority of all the ballots cast¦Mayoría de todas las papeletas
A majority of ballots still counting¦Mayoría de las que siguen contando
The most first choices of anyone¦Más primeras preferencias que nadie
A result after one single count¦Un resultado en un solo recuento
Plurality adds their votes together¦La mayoría simple suma sus votos
Similar candidates are removed first¦Los parecidos se eliminan primero
Voters must rank both of them last¦Hay que poner a ambos al final
Their backers divide, so a rival leads¦Se reparten sus votos y otro gana
`);
