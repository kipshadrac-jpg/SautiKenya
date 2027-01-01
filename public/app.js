const $=s=>document.querySelector(s);
let allStories=[];
const fallbackImg="https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=900&q=80";
const safe=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function openStory(id){
 const s=allStories.find(x=>x.id===id);if(!s)return;
 let html='<div class="article-category">'+safe(s.tag||s.category.toUpperCase())+' / '+safe(s.category)+'</div>';
 html+='<h1>'+safe(s.title)+'</h1><p class="article-dek">'+safe(s.dek)+'</p>';
 html+='<div class="article-byline">By <b>'+safe(s.author)+'</b> · '+safe(s.date)+' · '+safe(s.read)+'</div>';
 html+='<div class="article-body">'+(window.SautiRenderBlocks?window.SautiRenderBlocks(s):(s.body||[]).map(p=>'<p>'+safe(p)+'</p>').join(""))+'</div>';
 if(s.takeaway)html+='<div class="article-takeaway">THE TAKEAWAY<br>'+safe(s.takeaway)+'</div>';
 if(s.sources&&s.sources.length)html+='<div class="source-list"><h3>READ THE SOURCES</h3>'+s.sources.map(x=>'<a href="'+safe(x.url)+'" target="_blank" rel="noopener noreferrer">'+safe(x.label)+' ↗</a>').join("")+'</div>';
 $("#modalContent").innerHTML=html;$("#storyModal").classList.add("open");$("#storyModal").setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
}
function closeStory(){$("#storyModal").classList.remove("open");$("#storyModal").setAttribute("aria-hidden","true");document.body.style.overflow=""}
function renderStories(filter){
 const items=filter==="All"?allStories:allStories.filter(s=>s.category===filter);
 $("#storyGrid").innerHTML=items.map(s=>'<article class="story-card" data-open="'+safe(s.id)+'"><div class="card-image"><img src="'+safe(s.image||fallbackImg)+'" alt="" loading="lazy"><span class="card-tag">'+safe(s.tag||s.category.toUpperCase())+'</span></div><div class="card-meta"><span>'+safe(s.category.toUpperCase())+'</span><span>'+safe(s.read)+'</span></div><h3>'+safe(s.title)+'</h3><p>'+safe(s.dek)+'</p><div class="card-by">BY '+safe(s.author.toUpperCase())+' · '+safe(s.date.toUpperCase())+'</div></article>').join("");
}
async function init(){
 const d=new Date();$("#today").textContent=d.toLocaleDateString("en-KE",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).toUpperCase();
 $("#edition").textContent=d.toLocaleDateString("en-KE",{weekday:"long"}).toUpperCase()+" EDITION";
 try{const r=await fetch("/api/stories");allStories=await r.json();renderStories("All");}catch(e){$("#storyGrid").textContent="Stories are temporarily unavailable."}
 const featured=allStories[0];if(featured)document.querySelector(".read-link").addEventListener("click",()=>openStory(featured.id));
 try{
  const r=await fetch("/api/headlines");const data=await r.json();const items=data.items||[];
  if(items.length){
   $("#tickerContent").textContent=items.slice(0,4).map(x=>x.title).join("  •  ");
   $("#headlineList").innerHTML=items.slice(0,12).map(x=>'<div class="headline-row"><span class="headline-source">'+safe(x.source)+'</span><a href="'+safe(x.url)+'" target="_blank" rel="noopener noreferrer">'+safe(x.title)+'</a><span class="headline-date">'+safe(x.date||"LATEST")+'</span></div>').join("");
  }else{$("#tickerContent").textContent="Independent Kenyan reporting, analysis and stories from across the country.";$("#headlineList").innerHTML='<p class="loading">Live feeds are temporarily unavailable. Explore Sauti Kenya original stories above.</p>'}
 }catch(e){$("#headlineList").innerHTML='<p class="loading">Live feeds are temporarily unavailable. Explore Sauti Kenya original stories above.</p>'}
}
$("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderStories(b.dataset.filter)});
$("#storyGrid").addEventListener("click",e=>{const card=e.target.closest("[data-open]");if(card)openStory(card.dataset.open)});
document.addEventListener("click",e=>{if(e.target.matches("[data-close]"))closeStory()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeStory()});
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$("#mainNav").addEventListener("click",e=>{if(e.target.tagName==="A")$("#mainNav").classList.remove("open")});
$("#newsletterForm").addEventListener("submit",e=>{e.preventDefault();$("#newsletterMsg").textContent="Thanks for your interest. Newsletter subscriptions are not active in this preview.";});
init();