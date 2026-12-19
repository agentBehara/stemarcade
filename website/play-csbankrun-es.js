/* Real-world game csbankrun (H147, Career Case File: the bank run simulator): play-screen text in Spanish. */
PLAY('es', `
@csbankrun
h¦Trabaja en miles de millones de unidades todo el tiempo. Pasa los porcentajes a decimales antes de multiplicar (85 % = 0.85). Para la pérdida de un bono, multiplica primero la caída de precio por punto por el número de puntos y aplica ese porcentaje al valor de los bonos. El capital propio puede quedar por debajo de cero.
1¦El balance¦<b>Expediente:</b> eres la persona responsable de riesgos de un banco ficticio; todas las cifras están en miles de millones de unidades. El banco tiene <b>150</b> en bonos, <b>50</b> en préstamos y <b>20</b> en efectivo, así que sus activos son <b>220</b>. Los clientes han depositado <b>200</b>. Fija el <b>capital propio</b> del banco.¦Capital propio = activos − depósitos = 220 − 200 = 20 mil millones de unidades. Es el colchón de los dueños: cualquier pérdida sale primero de él.
2¦¿Quién retira primero?¦Corre la noticia de que los bonos del banco han perdido valor. ¿Qué clientes tienen el motivo más fuerte para retirar su dinero <b>primero</b>?¦Los depósitos por encima del límite del seguro podrían perderse si el banco quiebra, así que las grandes empresas son las que más ganan saliendo pronto. Los ahorradores asegurados están protegidos, los prestatarios deben dinero al banco en lugar de que se lo deban a ellos, y los accionistas no pueden retirar su participación.
3¦Por encima del límite¦El seguro de depósitos cubre cada cuenta solo hasta un límite. En este banco, el <b>85 %</b> de los <b>200</b> mil millones de unidades en depósitos está por encima del límite. Fija los depósitos <b>no asegurados</b>, en miles de millones de unidades.¦No asegurados = 0.85 × 200 = 170 mil millones de unidades; solo 30 están totalmente protegidos. Quienes tienen esos 170 tienen motivos para irse a la primera señal de problemas.
4¦Suben los tipos¦Los tipos de interés suben <b>3</b> puntos porcentuales. Los bonos del banco pierden cerca del <b>8 %</b> de su valor por cada punto. Fija la pérdida sobre los <b>150</b> mil millones de unidades en bonos.¦Caída de precio ≈ 8 × 3 % = 24 %, y 0.24 × 150 = 36 mil millones de unidades. Como muestra Bond Seesaw, cuando suben los tipos bajan los precios de los bonos ya emitidos.
5¦¿Bajo cero?¦El banco empezó con <b>20</b> mil millones de unidades de capital propio, y sus bonos muestran ahora una pérdida de <b>36</b>. Fija el capital propio después de la pérdida (puede ser negativo).¦Capital después = 20 − 36 = −16 mil millones de unidades. A los precios de hoy, los activos (220 − 36 = 184) valen menos que los 200 que se deben a los depositantes, así que el colchón ha desaparecido.
6¦El reloj del efectivo¦Los depositantes retiran ahora <b>4</b> mil millones de unidades por hora, y el banco tiene <b>20</b> mil millones de unidades en efectivo. ¿Durante cuántas horas puede seguir pagando solo con efectivo?¦Horas = efectivo ÷ retiros por hora = 20 ÷ 4 = 5 horas. Después, el banco debe vender bonos con pérdida o pedir prestado; por eso importan tanto los retiros en línea, que se hacen en horas.
7¦La mejor jugada¦Como responsable de riesgos debes conseguir efectivo vendiendo bonos, lo que mostrará la pérdida. ¿Qué jugada da al banco la mejor opción de evitar un pánico?¦Con préstamos de respaldo y capital nuevo ya acordados, el banco puede mostrar la pérdida y aun así demostrar que puede pagar a todos. Vender de inmediato es honesto y consigue efectivo, pero anunciar una pérdida sin respaldo preparado empujó a los grandes depositantes no asegurados a huir, y eso desató el pánico real. Ocultar la pérdida no está permitido, y congelar los retiros rompe la promesa de un depósito y extiende el pánico.
8¦Lo que vigilan ahora los supervisores¦<b>Qué cambió:</b> ahora trabajas para el supervisor bancario. Después del pánico real, ¿qué conjunto de medidas vigilan más de cerca los supervisores?¦El riesgo de tipos muestra cuánto pueden perder los bonos, la parte no asegurada muestra cuántos depositantes podrían huir y la velocidad de salida muestra lo rápido que puede vaciarse el efectivo (en el caso real salieron 42 mil millones de dólares en un día). Las sucursales, el precio de la acción y los edificios dicen poco sobre un pánico.
`);
LABELS('es', `
cash¦efectivo
loans¦préstamos
bonds¦bonos
deposits¦depósitos
assets¦activos
equity¦capital propio
insured¦asegurados
uninsured¦no asegurados
each square = 1 billion units¦cada cuadro = mil millones de unidades
uninsured share¦parte no asegurada
interest rate¦tipo de interés
rate¦tipo
bond price¦precio del bono
loss¦pérdida
rate rise (points)¦subida del tipo (puntos)
price fall per point¦caída de precio por punto
equity after the loss¦capital tras la pérdida
bond loss¦pérdida en bonos
demo clock¦reloj de demostración
hours¦horas
withdrawals per hour¦retiros por hora
bank equity (billion units)¦capital del banco (millardos)
uninsured deposits (billion units)¦no asegurados (millardos)
bond loss (billion units)¦pérdida en bonos (millardos)
equity after the loss (billion units)¦capital tras pérdida (millardos)
hours until the cash runs out¦horas hasta agotar el efectivo
Small savers with fully insured accounts¦Pequeños ahorradores con cuentas aseguradas
Borrowers who are paying back loans¦Prestatarios que devuelven sus préstamos
Big firms with deposits above the limit¦Grandes empresas con depósitos sobre el límite
The bank's own shareholders and owners¦Los propios accionistas y dueños del banco
Sell the bonds now and announce the loss¦Vender ya los bonos y anunciar la pérdida
Line up backup funding and capital first¦Asegurar antes financiación y capital extra
Say nothing and hope depositors stay calm¦Callar y esperar que nadie se alarme
Stop all withdrawals until rates fall¦Frenar los retiros hasta que bajen los tipos
Branch count, staff numbers, opening hours¦Sucursales, plantilla, horarios de apertura
Share price, dividends, advertising budget¦Precio de la acción, dividendos, publicidad
Building values, branch rents, office costs¦Valor de edificios, alquileres, gastos de oficina
Rate risk, uninsured share, outflow speed¦Riesgo de tipos, no asegurados, ritmo de salida
`);
