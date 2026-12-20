// Curriculum data for the Earth & Space topics added Dec 2026 (hand-written; merged into TB_CUR from teach/curric.js).
// TB_CUR.<country>.<topic> = {g:[first,last grade], u:[courses/standards]}. US entries name NGSS and AP Environmental Science.
(function(C){ if(!C) return; const add=(c,o)=>{ C[c]=C[c]||{}; Object.entries(o).forEach(([k,v])=>{ C[c][k]=v; }); };
const N='NGSS', AP='AP Environmental Science';
add('us',{earthquakes:{g:[6,12],u:[N,AP]},volcanoes:{g:[6,12],u:[N,AP]},minerals:{g:[6,10],u:[N,AP]},geotime:{g:[7,12],u:[N]},soil:{g:[6,12],u:[N,AP]},
  oceans:{g:[6,12],u:[N,AP]},fronts:{g:[6,12],u:[N,AP]},groundwater:{g:[7,12],u:[N,AP]},ozone:{g:[7,12],u:[N,AP]},topomaps:{g:[6,10],u:[N,AP]},
  energyres:{g:[6,12],u:[N,AP]},waterpollution:{g:[7,12],u:[N,AP]},landuse:{g:[6,12],u:[N,AP]},seasons:{g:[6,12],u:[N,AP]}});
// India (NCERT science): Some Natural Phenomena (8), Soil (7), Water: a Precious Resource (7), Pollution of Air and Water (8), Sources of Energy (10)
add('in',{earthquakes:{g:[8,8],u:[]},soil:{g:[7,7],u:[]},groundwater:{g:[7,7],u:[]},waterpollution:{g:[8,8],u:[]},energyres:{g:[8,10],u:[]}});
// UK: KS3 Science (Earth and atmosphere), GCSE Physics energy resources, GCSE Chemistry water and atmosphere, A-level Chemistry ozone
add('uk',{minerals:{g:[6,8],u:['KS3 Science Y7-9']},energyres:{g:[9,10],u:['GCSE Physics 8463']},waterpollution:{g:[9,10],u:['GCSE Chemistry 8462']},ozone:{g:[11,12],u:['A-level Chemistry 7405']}});
// IB: MYP Sciences and DP Environmental Systems and Societies
add('ib',{earthquakes:{g:[6,8],u:['IB MYP Sciences 1-3']},energyres:{g:[9,12],u:['IB MYP Sciences 4-5','IB DP ESS']},waterpollution:{g:[11,12],u:['IB DP ESS']},
  soil:{g:[11,12],u:['IB DP ESS']},ozone:{g:[11,12],u:['IB DP ESS']},landuse:{g:[11,12],u:['IB DP ESS']},groundwater:{g:[11,12],u:['IB DP ESS']}});
})(window.TB_CUR);
