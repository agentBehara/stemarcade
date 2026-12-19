/* Ore to Metal (hsmetal): play-screen text in Spanish. */
PLAY('es', `
@hsmetal
h¦Mena sulfurada: flotación por espuma y luego tostación al aire. Mena carbonatada: calcinación. En un diagrama de Ellingham gana la línea de abajo: resta la de arriba de la de abajo para obtener el ΔG° de la reducción. Electrólisis: moles de metal = It / (nF). Refinado: Si/Ge por zonas, Ni por Mond, Zr/Ti por van Arkel, Zn/Hg por destilación.
1¦¿Qué hay en la vagoneta?¦Cuatro muestras de mena salen de la mina en una vagoneta, cada una con su etiqueta. El ensayador anota una fórmula y un metal para cada una. ¿Qué anotación es <b>correcta</b>?¦La pirita de cobre (calcopirita) es CuFeS₂, la principal mena de cobre. La hematita es Fe₂O₃ (Fe₃O₄ es la magnetita), el cinabrio es el sulfuro HgS y la blenda de zinc es ZnS (ZnCO₃ es la calamina). Dos más para recordar: bauxita Al₂O₃·2H₂O y galena PbS.
2¦Hazla flotar¦Una vagoneta de <b>blenda de zinc, ZnS</b>, sale mezclada con mucha ganga arenosa. Los montajes 1, 2 y 3 están listos. ¿Qué método concentra esta <b>mena sulfurada</b>?¦La flotación por espuma sirve para menas sulfuradas: con aceite de pino y un colector, las partículas de ZnS se mojan con el aceite y suben con la espuma, mientras la ganga arenosa se moja con agua y se hunde. La separación magnética es para menas magnéticas como la magnetita, Fe₃O₄; la lixiviación con NaOH caliente se usa para la bauxita; la calcinación es un paso de calentamiento, no un método de concentración.
3¦¿Tostar o calcinar?¦La blenda de zinc, <b>ZnS</b>, y la calamina, <b>ZnCO₃</b>, deben convertirse ambas en óxido de zinc, ZnO, antes de la reducción. ¿Qué calentamiento corresponde a cada mena?¦La tostación calienta una mena sulfurada con aporte continuo de aire por debajo de su punto de fusión, y el azufre sale como SO₂: 2ZnS + 3O₂ → 2ZnO + 2SO₂. La calcinación calienta una mena carbonatada o hidratada con poco aire para que pierda CO₂ o agua: ZnCO₃ → ZnO + CO₂. El coque reduce el óxido solo después de estos pasos.
4¦Diagrama de Ellingham¦En este diagrama de Ellingham (ΔG° por mol de O₂), a <b>1000 K</b> la línea del Al₂O₃ marca <b>−900 kJ</b> y la del Cr₂O₃ marca <b>−600 kJ</b>. ¿Cuál es el ΔG° de 2/3 Cr₂O₃ + 4/3 Al → 2/3 Al₂O₃ + 4/3 Cr?¦Resta las dos reacciones de formación de óxidos: ΔG° = (−900) − (−600) = −300 kJ por mol de O₂. Es negativo porque la línea del Al₂O₃ queda por debajo de la del Cr₂O₃, así que el aluminio puede reducir el óxido de cromo(III) (reducción aluminotérmica).
5¦Celda de Hall–Héroult¦Se electroliza alúmina disuelta en criolita fundida a <b>9650 A</b> durante <b>3000 s</b>. En el cátodo, Al³⁺ + 3e⁻ → Al. Con M(Al) = 27 g/mol y F = 96500 C/mol, ¿cuántos kilogramos de aluminio se recogen?¦Carga Q = It = 9650 × 3000 C, así que moles de electrones = 9650 × 3000 / 96500 = 300 mol. Cada Al³⁺ necesita 3 electrones, así que 300 / 3 = 100 mol de Al, y 100 × 27 g = 2700 g = 2.7 kg.
6¦Puro para un reactor¦Al <b>circonio</b> bruto para piezas de reactores nucleares hay que quitarle las últimas trazas de <b>oxígeno y nitrógeno</b>. La refinería tiene cuatro montajes, del 1 al 4. ¿Qué método de refinado se usa?¦En el método de van Arkel, el Zr bruto se calienta con yodo y forma ZrI₄ volátil (Zr + 2I₂ → ZrI₄), que se descompone sobre un filamento de wolframio calentado a unos 1800 K y deposita Zr puro. El refinado por zonas se usa para Si y Ge, el proceso Mond para Ni y la destilación para Zn y Hg, de bajo punto de ebullición.
`);
LABELS('es', `
ΔG° of reaction (kJ)¦ΔG° de la reacción (kJ)
mass of aluminium (kg)¦masa de aluminio (kg)
Haematite: Fe₃O₄ (iron)¦Hematita: Fe₃O₄ (hierro)
Cinnabar: HgO (mercury)¦Cinabrio: HgO (mercurio)
Copper pyrites: CuFeS₂ (copper)¦Pirita de cobre: CuFeS₂ (cobre)
Zinc blende: ZnCO₃ (zinc)¦Blenda de zinc: ZnCO₃ (zinc)
Froth flotation: the ore clings to the froth¦Flotación por espuma: la mena se adhiere a la espuma
Magnetic separation: the ore is pulled to the magnet¦Separación magnética: el imán atrae la mena
Leaching: the ore dissolves in hot NaOH¦Lixiviación: la mena se disuelve en NaOH caliente
Calcination: the ore is heated in limited air¦Calcinación: la mena se calienta con poco aire
ZnS: roasting in air · ZnCO₃: calcination¦ZnS: tostación al aire · ZnCO₃: calcinación
ZnS: calcination · ZnCO₃: roasting in air¦ZnS: calcinación · ZnCO₃: tostación al aire
Both: calcination in limited air¦Ambas: calcinación con poco aire
Both: heating with coke straight away¦Ambas: calentar con coque directamente
Zone refining: impurities move with the molten zone¦Refinado por zonas: las impurezas viajan con la zona fundida
Mond process: the metal forms a volatile carbonyl with CO¦Proceso Mond: el metal forma un carbonilo volátil con CO
van Arkel method: a volatile iodide breaks up on a hot tungsten filament¦Método de van Arkel: un yoduro volátil se descompone sobre un filamento caliente de wolframio
Distillation: the metal boils off and leaves impurities behind¦Destilación: el metal hierve y deja atrás las impurezas
haematite¦hematita
cinnabar¦cinabrio
copper pyrites¦pirita de cobre
zinc blende¦blenda de zinc
air¦aire
coupled reaction¦reacción acoplada
graphite anodes (+)¦ánodos de grafito (+)
Al₂O₃ in molten cryolite¦Al₂O₃ en criolita fundida
molten Al¦Al fundido
carbon-lined steel tank: cathode (−)¦cuba de acero revestida de carbono: cátodo (−)
`);
