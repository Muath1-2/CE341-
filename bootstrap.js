import {prepareAccount} from './account.js';
import {hostedAccounts} from './supabase-config.js';
import {hostedLocation,loadHostedBackend} from './supabase-client.js';
try{const backend=hostedLocation(hostedAccounts,location)?await loadHostedBackend(hostedAccounts):null;globalThis.__CE341AccountStorage=await prepareAccount({backend});}
catch(error){const status=document.getElementById('accountSync');if(status)status.textContent='Account progress could not be opened. Reload before studying in this account.';throw error;}
await import('./app.js');
