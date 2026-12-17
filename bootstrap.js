import {prepareAccount} from './account.js';
try{globalThis.__CE341AccountStorage=await prepareAccount();}
catch(error){const status=document.getElementById('accountSync');if(status)status.textContent='Account progress could not be opened. Reload before studying in this account.';throw error;}
await import('./app.js');
