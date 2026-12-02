const P=[
{id:1,n:"Boxy Everyday Tee",c:"men",t:"T-Shirts",p:1299,i:"photo-1521572163474-6864f9cf17ab",b:"NEW"},
{id:2,n:"Washed Oxford Shirt",c:"men",t:"Shirts",p:2499,i:"photo-1576566588028-4147f3842f27"},
{id:3,n:"Utility Field Jacket",c:"men",t:"Jackets",p:5499,o:6999,i:"photo-1551028719-00167b16eac5",b:"SALE"},
{id:4,n:"Relaxed Street Tee",c:"men",t:"T-Shirts",p:1499,i:"photo-1503342217505-b0a15ec3261c"},
{id:5,n:"Minimal Crew Tee",c:"men",t:"T-Shirts",p:1199,i:"photo-1583743814966-8936f5b7be1a",b:"NEW"},
{id:6,n:"Court Low Sneakers",c:"men",t:"Footwear",p:3999,i:"photo-1542291026-7eec264c27ff"},
{id:7,n:"Tailored Weekend Blazer",c:"men",t:"Jackets",p:6499,i:"photo-1594938298603-c8148c4dae35"},
{id:8,n:"Layered Knit Set",c:"men",t:"Shirts",p:2999,o:3999,i:"photo-1489987707025-afc232f7ea0f",b:"SALE"},
{id:9,n:"Fluid Wrap Dress",c:"women",t:"Dresses",p:3499,i:"photo-1490481651871-ab68de25d43d",b:"NEW"},
{id:10,n:"Soft Linen Co-ord",c:"women",t:"Co-ords",p:4299,i:"photo-1515886657613-9f3515b0c78f"},
{id:11,n:"Autumn Layer Coat",c:"women",t:"Jackets",p:6999,o:8499,i:"photo-1539109136881-3be0616acf4b",b:"SALE"},
{id:12,n:"City Edit Blouse",c:"women",t:"Tops",p:1899,i:"photo-1445205170230-053b83016050"},
{id:13,n:"Sunday Midi Dress",c:"women",t:"Dresses",p:3199,i:"photo-1469334031218-e382a71b716b",b:"NEW"},
{id:14,n:"Everyday Knit Top",c:"women",t:"Tops",p:1599,i:"photo-1483985988355-763728e1935b"},
{id:15,n:"Studio Wide Trousers",c:"women",t:"Co-ords",p:2799,i:"photo-1558769132-cb1aea458c5e"},
{id:16,n:"Weekend Folded Basics",c:"women",t:"Tops",p:999,o:1399,i:"photo-1523381210434-271e8be1f52b",b:"SALE"}];
const IMG=(i,w=800)=>`https://images.unsplash.com/${i}?auto=format&fit=crop&w=${w}&q=80`;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const fmt=n=>"₹"+n.toLocaleString("en-IN");
const Q=new URLSearchParams(location.search);
const gc=()=>{try{return JSON.parse(localStorage.getItem("unx")||"[]")}catch(e){return[]}};
const sc=c=>{try{localStorage.setItem("unx",JSON.stringify(c))}catch(e){}};
const cnt=()=>gc().reduce((a,x)=>a+x.q,0);
const toast=m=>{let t=$(".toast");t.innerHTML='<i class="fa-solid fa-circle-check"></i> '+m;t.classList.add("on");setTimeout(()=>t.classList.remove("on"),2200)};
const card=p=>`<a class="card" href="product.html?id=${p.id}"><div class="ph"><img loading="lazy" src="${IMG(p.i,600)}" alt="${p.n}" onerror="this.style.opacity=0">${p.b?`<span class="bd">${p.b}</span>`:""}<button class="hrt" aria-label="Save"><i class="fa-regular fa-heart"></i></button></div><h3>${p.n}</h3><p class="mu">${p.t} · ${p.c=="men"?"Men":"Women"}</p><p><b>${fmt(p.p)}</b>${p.o?`<s>${fmt(p.o)}</s>`:""}</p></a>`;
const pg=document.body.dataset.page;
const nav=[["index","Home"],["men","Men"],["women","Women"],["search?q=new","New In"],["search?q=sale","Sale"],["about","About"]];
const header=`<div class="ann">Free shipping over ₹2,999 · Easy 14-day returns · New drop every Friday</div>
<header><div class="w hd"><button class="bg" id="bg" aria-label="Menu"><i class="fa-solid fa-bars"></i></button><a class="logo" href="index.html">UN<i>/</i>ORDINARY</a>
<nav id="nav">${nav.map(([h,l])=>`<a href="${h.split("?")[0]}.html${h.includes("?")?"?"+h.split("?")[1]:""}" class="${h==pg?"on":""}${l=="Sale"?" sale":""}">${l}</a>`).join("")}</nav><span class="sp"></span>
<form class="sb" action="search.html"><i class="fa-solid fa-magnifying-glass"></i><input name="q" id="q" autocomplete="off" placeholder="Search tees, dresses, jackets…" value="${pg=="search"?(Q.get("q")||""):""}"><div class="sg" id="sg"></div></form>
<a class="ic" href="cart.html" aria-label="Bag"><i class="fa-solid fa-bag-shopping"></i><span class="bt">Bag</span><b id="cc">${cnt()}</b></a></div>
<div class="msb"><form action="search.html"><input name="q" placeholder="Search…"></form></div></header>`;
const footer=`<footer><div class="w"><div class="nl"><div><h2>Join the Unordinary list.</h2><p>Early access to drops, plus 10% off your first order.</p></div>
<form id="nlf"><input type="email" required placeholder="Your email address"><button class="btn">Subscribe <i class="fa-solid fa-paper-plane"></i></button></form></div>
<div class="fc"><div><div class="logo" style="color:#fff;margin-bottom:12px">UN<i>/</i>ORDINARY</div><p>Considered everyday clothing for people who’d rather stand out than fit in.</p></div>
<div><h4>Shop</h4><a href="men.html">Men</a><a href="women.html">Women</a><a href="search.html?q=new">New In</a><a href="search.html?q=sale">Sale</a></div>
<div><h4>Help</h4><a href="about.html#contact">Contact</a><a href="about.html">Shipping</a><a href="about.html">Returns</a></div>
<div><h4>Follow</h4><a href="https://www.instagram.com/accounts/login/"><i class="fa-brands fa-instagram"></i>Instagram</a><a href="https://www.pinterest.com/"><i class="fa-brands fa-pinterest"></i>Pinterest</a><a href="https://www.youtube.com/"><i class="fa-brands fa-youtube"></i>YouTube</a></div></div>
<div class="cp">© 2026 Unordinary. A student project — not a real store.</div></div></footer><div class="toast"></div>`;
const hero=()=>`<section class="hero"><div class="t"><span class="mu">AUTUMN / WINTER 2026</span><h1>Wear what<br>feels <em>unordinary.</em></h1><p>Clean cuts, honest fabrics and colours with a pulse. Built for everyday, made to be noticed.</p><div class="row"><a class="btn" href="men.html">Shop Men <i class="fa-solid fa-arrow-right"></i></a><a class="btn o" href="women.html">Shop Women <i class="fa-solid fa-arrow-right"></i></a></div></div><div class="im"><img src="${IMG("photo-1441984904996-e0b6ba687e04",1200)}" alt="Unordinary collection" onerror="this.style.opacity=0"></div></section>`;
const R={
index:()=>hero()+`<div class="strip"><div class="w"><div><i class="fa-solid fa-truck-fast"></i><b>Free Shipping</b><span>On orders over ₹2,999</span></div><div><i class="fa-solid fa-rotate-left"></i><b>14-Day Returns</b><span>No questions asked</span></div><div><i class="fa-solid fa-shield-halved"></i><b>Secure Payments</b><span>UPI, cards, COD</span></div><div><i class="fa-solid fa-bolt"></i><b>New Weekly</b><span>Fresh drops every Friday</span></div></div></div>
<section class="sec w"><div class="tiles"><a class="tile" href="men.html"><img src="${IMG("photo-1489987707025-afc232f7ea0f",900)}" alt="Menswear" onerror="this.style.opacity=0"><div><h3>Menswear</h3><span>Shop the edit <i class="fa-solid fa-arrow-right"></i></span></div></a><a class="tile" href="women.html"><img src="${IMG("photo-1490481651871-ab68de25d43d",900)}" alt="Womenswear" onerror="this.style.opacity=0"><div><h3>Womenswear</h3><span>Shop the edit <i class="fa-solid fa-arrow-right"></i></span></div></a></div></section>
<section class="w"><div class="sh"><h2>New Arrivals</h2><a href="search.html?q=new">View all</a></div><div class="grid">${P.filter(p=>p.b=="NEW").concat(P.filter(p=>!p.b).slice(0,4)).slice(0,8).map(card).join("")}</div></section>
<section class="sec w"><div class="ban"><div><span>END OF SEASON</span><h2>Up to 30% off the Winter Layer edit.</h2><p>Jackets, knits and coats, while stock lasts.</p><a class="btn" href="search.html?q=sale">Shop Sale <i class="fa-solid fa-arrow-right"></i></a></div><img src="${IMG("photo-1434389677669-e08b4cac3105",900)}" alt="Sale" onerror="this.style.opacity=0"></div></section>
<section class="w"><div class="sh"><h2>Best Sellers</h2></div><div class="grid">${P.filter(p=>[2,6,9,12].includes(p.id)).map(card).join("")}</div></section>`,
men:()=>shop("men","Menswear","Tees, shirts, jackets and footwear built for daily rotation."),
women:()=>shop("women","Womenswear","Dresses, co-ords and layers with an easy, confident feel."),
search:()=>{const q=(Q.get("q")||"").toLowerCase().trim(),r=P.filter(p=>q=="new"?p.b=="NEW":q=="sale"?p.b=="SALE":(p.n+p.t+p.c).toLowerCase().includes(q));
return `<div class="w ph1"><h1>${q=="new"?"New In":q=="sale"?"Sale":`Results for “${q}”`}</h1><p>${r.length} item${r.length==1?"":"s"}</p></div><div class="w sec" style="padding-top:30px">${r.length?`<div class="grid">${r.map(card).join("")}</div>`:`<div style="text-align:center;padding:50px 0"><i class="fa-solid fa-magnifying-glass" style="font-size:44px;color:var(--ln);margin-bottom:16px"></i><p>Nothing found. Try “tee”, “dress” or “jacket”.</p></div>`}</div>`},
product:()=>{const p=P.find(x=>x.id==Q.get("id"))||P[0];
return `<div class="w pd"><div class="ph"><img src="${IMG(p.i,1000)}" alt="${p.n}" onerror="this.style.opacity=0"></div><div><span class="mu">${p.c=="men"?"Men":"Women"} / ${p.t}</span><h1>${p.n}</h1><div class="pr">${fmt(p.p)}${p.o?` <s class="mu">${fmt(p.o)}</s>`:""}</div><p class="mu">Made from soft, breathable fabric with a relaxed, modern fit. Designed to layer, built to last.</p><b style="display:block;margin-top:24px">Select size</b><div class="sz" id="sz">${["S","M","L","XL"].map((s,i)=>`<button class="${i==1?"on":""}">${s}</button>`).join("")}</div><button class="btn" id="add" style="width:100%"><i class="fa-solid fa-bag-shopping"></i> Add to Bag</button><ul><li><i class="fa-solid fa-leaf"></i>100% cotton / premium blend</li><li><i class="fa-solid fa-truck-fast"></i>Free shipping over ₹2,999</li><li><i class="fa-solid fa-rotate-left"></i>Easy 14-day returns</li></ul></div></div>
<section class="w"><div class="sh"><h2>You may also like</h2></div><div class="grid">${P.filter(x=>x.c==p.c&&x.id!=p.id).slice(0,4).map(card).join("")}</div></section>`},
cart:()=>{const c=gc(),t=c.reduce((a,x)=>a+P.find(p=>p.id==x.id).p*x.q,0),sh=t>2999||!t?0:149;
return `<div class="w ph1"><h1>Your Bag</h1></div><div class="w sec" style="padding-top:20px">${c.length?c.map((x,k)=>{const p=P.find(y=>y.id==x.id);return `<div class="ci"><img src="${IMG(p.i,200)}" alt=""><div><b>${p.n}</b><p class="mu">Size ${x.s} · Qty ${x.q}</p><button data-k="${k}"><i class="fa-regular fa-trash-can"></i> Remove</button></div><b>${fmt(p.p*x.q)}</b></div>`}).join("")+`<div class="sum"><p><span>Subtotal</span><b>${fmt(t)}</b></p><p><span>Shipping</span><b>${sh?fmt(sh):"Free"}</b></p><p><span>Total</span><b>${fmt(t+sh)}</b></p><button class="btn" style="width:100%" id="co"><i class="fa-solid fa-lock"></i> Checkout</button></div>`:`<div style="text-align:center;padding:50px 0"><i class="fa-solid fa-bag-shopping" style="font-size:54px;color:var(--ln);margin-bottom:18px"></i><p>Your bag is empty.</p><a class="btn" href="index.html" style="margin-top:18px">Keep shopping</a></div>`}</div>`},
about:()=>`<div class="w sec"><div class="ab"><img src="${IMG("photo-1523381210434-271e8be1f52b",900)}" alt="" onerror="this.style.opacity=0"><div><span class="mu">OUR STORY</span><h2>Clothes for people who refuse to blend in.</h2><p>Unordinary started with a simple idea: everyday basics shouldn’t be boring. We design considered pieces in honest fabrics, with small details that make them yours.</p><p>Every drop is limited, every cut is tested, and every order ships with care.</p><h2 id="contact" style="font-size:28px;margin-top:30px">Contact us</h2><form class="c" id="cf"><input required placeholder="Your name"><input type="email" required placeholder="Email"><textarea rows="4" required placeholder="How can we help?"></textarea><button class="btn">Send message <i class="fa-solid fa-paper-plane"></i></button></form></div></div></div>`};
function shop(c,title,sub){const L=P.filter(p=>p.c==c),T=["All",...new Set(L.map(p=>p.t))];
return `<div class="w ph1"><h1>${title}</h1><p>${sub}</p></div><div class="w"><div class="bar"><div class="chips" id="ch">${T.map((t,i)=>`<button class="chip ${i?"":"on"}">${t}</button>`).join("")}</div><select id="so"><option value="">Sort: Featured</option><option value="a">Price: Low to High</option><option value="d">Price: High to Low</option></select></div><div class="grid" id="gr">${L.map(card).join("")}</div></div><div style="height:60px"></div>`}
document.body.innerHTML=header+`<main>${(R[pg]||R.index)()}</main>`+footer;
$("#bg").onclick=()=>{const o=$("#nav").classList.toggle("open"),i=$("#bg i");i.className=o?"fa-solid fa-xmark":"fa-solid fa-bars"};
const qi=$("#q"),sg=$("#sg");
qi.oninput=()=>{const v=qi.value.toLowerCase().trim(),r=v?P.filter(p=>(p.n+p.t).toLowerCase().includes(v)).slice(0,5):[];
sg.style.display=r.length?"block":"none";sg.innerHTML=r.map(p=>`<a href="product.html?id=${p.id}"><img src="${IMG(p.i,100)}" alt=""><div>${p.n}<br><small>${fmt(p.p)}</small></div></a>`).join("")};
document.addEventListener("click",e=>{if(!e.target.closest(".sb"))sg.style.display="none"});
if(pg=="men"||pg=="women"){const c=pg,draw=()=>{let L=P.filter(p=>p.c==c),t=$(".chip.on").textContent,s=$("#so").value;
if(t!="All")L=L.filter(p=>p.t==t);if(s)L.sort((a,b)=>s=="a"?a.p-b.p:b.p-a.p);$("#gr").innerHTML=L.map(card).join("");rv()};
$$(".chip").forEach(b=>b.onclick=()=>{$(".chip.on").classList.remove("on");b.classList.add("on");draw()});$("#so").onchange=draw}
if(pg=="product"){let s="M";$$("#sz button").forEach(b=>b.onclick=()=>{$("#sz .on").classList.remove("on");b.classList.add("on");s=b.textContent});
$("#add").onclick=()=>{const c=gc(),id=+(Q.get("id")||1),f=c.find(x=>x.id==id&&x.s==s);f?f.q++:c.push({id,s,q:1});sc(c);$("#cc").textContent=cnt();$("#cc").classList.remove("bump");void $("#cc").offsetWidth;$("#cc").classList.add("bump");toast("Added to your bag")}}
if(pg=="cart"){$$("[data-k]").forEach(b=>b.onclick=()=>{const c=gc();c.splice(+b.dataset.k,1);sc(c);location.reload()});
const co=$("#co");if(co)co.onclick=()=>{sc([]);toast("Demo checkout complete — thank you!");setTimeout(()=>location.reload(),1500)}}
$("#nlf").onsubmit=e=>{e.preventDefault();e.target.reset();toast("You’re on the list")};
const cf=$("#cf");if(cf)cf.onsubmit=e=>{e.preventDefault();e.target.reset();toast("Message sent")};

/* animations */
const io="IntersectionObserver"in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -40px 0px"}):null;
function rv(){$$(".sh,.tile,.card,.ban,.strip .w>div,.ab>*,.pd>*,.ci,.sum,.ph1,.bar,.fc>div,.nl>*").forEach(e=>{if(e.dataset.rv)return;e.dataset.rv=1;e.classList.add("rv");e.style.setProperty("--d",[].indexOf.call(e.parentNode.children,e)%4*90+"ms");io?io.observe(e):e.classList.add("in")})}
rv();
const hd=$("header");addEventListener("scroll",()=>hd.classList.toggle("sc",scrollY>8),{passive:true});
document.addEventListener("click",e=>{const h=e.target.closest(".hrt");if(h){e.preventDefault();const on=h.classList.toggle("on");h.firstChild.className=on?"fa-solid fa-heart":"fa-regular fa-heart";toast(on?"Saved to wishlist":"Removed from wishlist");return}
const a=e.target.closest("a[href]");if(!a||e.ctrlKey||e.metaKey||e.shiftKey||a.target)return;const u=a.getAttribute("href");
if(/^[\w-]+\.html/.test(u)&&u.split("?")[0]!=location.pathname.split("/").pop()+"x"){e.preventDefault();document.body.classList.add("out");setTimeout(()=>location.href=a.href,220)}});
addEventListener("pageshow",()=>document.body.classList.remove("out"));
