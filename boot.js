/* Последним: снимки, оформление, запуск, связь с облаком */
PHOTO.local().then(()=>PHOTO.applyAll()).catch(()=>{}).then(()=>{ applyUI(); start(); if (location.hash!=="#pv") { pull(); PHOTO.sync(); } });
