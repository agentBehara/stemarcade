SEED_LIMIT = "try{ if(!localStorage.getItem('pa_limit')) localStorage.setItem('pa_limit', JSON.stringify({mins:120,pin:null,used:0,bonus:0,last:0})); }catch(e){}"
SEED_PLAYER = "try{ if(!localStorage.getItem('pa_players')) localStorage.setItem('pa_players', JSON.stringify({active:'Tester',list:{Tester:{nick:'Tester',points:1000,wins:0,misses:0,earned:0,lost:0,games:{}}}})); }catch(e){}"
SEED = SEED_LIMIT + SEED_PLAYER
