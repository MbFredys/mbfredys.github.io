const menu=document.querySelector('.mobiletoggle');const links=document.querySelector('.navlinks');if(menu&&links){menu.addEventListener('click',()=>{let open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'✕':'☰'});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}))}

// Keep the professional experience accordion compact: only one entry expanded.
document.querySelectorAll('.timeline').forEach(timeline=>{timeline.querySelectorAll('details.job').forEach(entry=>{entry.addEventListener('toggle',()=>{if(entry.open){timeline.querySelectorAll('details.job[open]').forEach(other=>{if(other!==entry)other.open=false;});}});});});
