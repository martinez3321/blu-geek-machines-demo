(function(){
  "use strict";
  var WA_FALLBACK = "2348063880401";
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function waLink(num,text){return "https://wa.me/"+num+"?text="+encodeURIComponent(text||"Hello Blu Geek Machines, I need poultry/farm equipment. Please send me the current price and availability.");}

  // Product / blog filters (work on static fallback too)
  function wireFilters(chipSel, cardSel, attr){
    var chips=document.querySelectorAll(chipSel), cards=document.querySelectorAll(cardSel);
    chips.forEach(function(chip){ chip.addEventListener('click',function(){
      chips.forEach(function(c){c.setAttribute('aria-pressed','false');});
      chip.setAttribute('aria-pressed','true');
      var f=chip.getAttribute(attr);
      cards.forEach(function(card){
        var cat=card.getAttribute('data-cat')||card.getAttribute('data-filter-cat');
        card.classList.toggle('hidden', f!=='all' && cat!==f);
      });
    });});
  }
  function wireThumbs(scope){
    (scope||document).querySelectorAll('.thumbs').forEach(function(group){
      var main=group.closest('.card').querySelector('.ph img');
      group.querySelectorAll('button').forEach(function(btn){
        btn.addEventListener('click',function(){
          group.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed','false');});
          btn.setAttribute('aria-pressed','true');
          main.src=btn.getAttribute('data-src'); main.alt=btn.getAttribute('data-alt');
        });
      });
    });
  }
  wireFilters('.chip[data-filter]','#productGrid .card','data-filter');
  wireFilters('.chip[data-blog-filter]','.post-card','data-blog-filter');
  wireThumbs(document);

  // WhatsApp enquiry form -> opens WhatsApp with message written
  var form=document.getElementById('enquiryForm');
  if(form){ form.addEventListener('submit',function(e){
    e.preventDefault();
    var eq=document.getElementById('eq').value;
    var cap=document.getElementById('capacity').value.trim();
    var loc=document.getElementById('location').value.trim();
    var name=document.getElementById('buyerName').value.trim();
    var msg="Hello Blu Geek Machines, I need "+eq+".";
    if(cap) msg+=" Capacity/quantity: "+cap+".";
    if(loc) msg+=" My location: "+loc+".";
    if(name) msg+=" My name is "+name+".";
    msg+=" Please send me the current price and availability.";
    window.open(waLink(window.__BGM_WA||WA_FALLBACK,msg),'_blank','noopener');
  });}

  // Live content: if content JSON loads, re-render products/blog/settings.
  // If it fails (offline, file://), the static HTML already on the page stays.
  function productCard(p, wa){
    var feats=(p.features||[]).map(function(f){return "<li>"+esc(f)+"</li>";}).join("");
    var thumbs="";
    if(p.extra_images && p.extra_images.length){
      var btns=[{src:p.image,alt:p.image_alt}].concat(p.extra_images).map(function(im,i){
        return '<button type="button" data-src="'+esc(im.src)+'" data-alt="'+esc(im.alt)+'" aria-pressed="'+(i===0)+'"><img src="'+esc(im.src)+'" alt=""></button>';
      }).join("");
      thumbs='<div class="thumbs" role="group" aria-label="'+esc(p.name)+' photos">'+btns+'</div>';
    }
    return '<article class="card" id="'+esc(p.id)+'" data-cat="'+esc(p.filter)+'">'
      +'<div class="ph'+(p.contain?' contain':'')+'"><img src="'+esc(p.image)+'" alt="'+esc(p.image_alt)+'" loading="lazy">'
      +(p.illustrative?'<span class="illus">Illustrative photo</span>':'')+'</div>'+thumbs
      +'<div class="body"><span class="cat">'+esc(p.category)+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.description)+'</p>'
      +(feats?'<ul>'+feats+'</ul>':'')
      +'<div class="actions"><a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="'+waLink(wa,p.whatsapp_text)+'">'+esc(p.cta_label||"Request price")+'</a>'
      +'<a class="btn btn-ghost btn-sm" href="tel:+2348063880401">Call</a></div>'
      +'<span class="price-note">'+esc(p.price_note||"Current price on request")+'</span></div></article>';
  }
  function postCard(p){
    var d=p.date?new Date(p.date+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}):"";
    return '<article class="post-card" data-filter-cat="'+esc(p.filter)+'">'
      +'<div class="ph"><img src="'+esc(p.image)+'" alt="'+esc(p.image_alt)+'" loading="lazy"></div>'
      +'<div class="body"><div class="post-meta"><span class="cat">'+esc(p.category)+'</span><span>'+esc(d)+'</span><span>'+esc(p.reading_time||"")+'</span></div>'
      +'<h2><a href="/blog/'+esc(p.slug)+'/">'+esc(p.title)+'</a></h2><p>'+esc(p.excerpt)+'</p>'
      +'<a class="btn btn-ghost btn-sm" href="/blog/'+esc(p.slug)+'/">Read the guide</a></div></article>';
  }
  function loadJSON(url){ return fetch(url,{cache:"no-cache"}).then(function(r){ if(!r.ok) throw new Error(r.status); return r.json(); }); }

  loadJSON('/content/settings.json').then(function(st){
    window.__BGM_WA = st.whatsapp_number || WA_FALLBACK;
    document.querySelectorAll('[data-setting="address"]').forEach(function(el){var u='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(st.address);el.innerHTML='<a class="map-link" href="'+u+'" target="_blank" rel="noopener" aria-label="Get directions to Blu Geek Machines on Google Maps">'+esc(st.address)+' ↗</a>';});
    document.querySelectorAll('[data-setting="hours"]').forEach(function(el){el.textContent=st.hours;});
    document.querySelectorAll('[data-setting="phone_primary"]').forEach(function(el){el.textContent=st.phone_primary_display; el.href="tel:"+st.phone_primary_tel;});
    ['homepage_headline','homepage_intro'].forEach(function(k){
      document.querySelectorAll('[data-setting="'+k+'"]').forEach(function(el){
        if(st[k] && st[k]!==el.getAttribute('data-default')) el.textContent=st[k];
      });
    });
    document.querySelectorAll('[data-setting="phone_secondary"]').forEach(function(el){el.textContent=st.phone_secondary_display; el.href="tel:"+st.phone_secondary_tel;});
    if(st.hero_image){document.querySelectorAll('.hero-bg,.page-hero-bg').forEach(function(el){if(el.getAttribute('src')!==st.hero_image && el.closest('.hero')) el.src=st.hero_image;});}
    if(st.blog_hero_image){document.querySelectorAll('.blog-hero-bg').forEach(function(el){if(el.getAttribute('src')!==st.blog_hero_image) el.src=st.blog_hero_image;});}
  }).catch(function(){ /* static fallback stays */ });

  var grid=document.getElementById('productGrid');
  if(grid){
    Promise.all([loadJSON('/content/products.json'), loadJSON('/content/settings.json').catch(function(){return{};})])
    .then(function(res){
      var list=(res[0].products||[]).filter(function(p){return p.status!=="draft";});
      if(!list.length) return;
      grid.innerHTML=list.map(function(p){return productCard(p,(res[1]||{}).whatsapp_number||WA_FALLBACK);}).join("");
      wireFilters('.chip[data-filter]','#productGrid .card','data-filter');
      wireThumbs(grid);
    }).catch(function(){ /* static fallback stays */ });
  }
  var blogGrid=document.getElementById('blogGrid');
  if(blogGrid){
    loadJSON('/content/blog.json').then(function(data){
      var list=(data.posts||[]).filter(function(p){return p.status!=="draft";});
      if(!list.length) return;
      blogGrid.innerHTML=list.map(postCard).join("");
      wireFilters('.chip[data-blog-filter]','.post-card','data-blog-filter');
    }).catch(function(){ /* static fallback stays */ });
  }
  // Article page: refresh body from blog.json if present
  var art=document.querySelector('[data-article-slug]');
  if(art){
    loadJSON('/content/blog.json').then(function(data){
      var p=(data.posts||[]).filter(function(x){return x.slug===art.getAttribute('data-article-slug');})[0];
      if(!p) return;
      var body=document.getElementById('articleBody');
      if(body && p.body_html){
        body.innerHTML = p.body_html.indexOf('<')>-1 ? p.body_html
          : p.body_html.split(/\n\s*\n/).map(function(t){return '<p>'+esc(t.trim())+'</p>';}).join('');
      }
      var h=document.getElementById('articleTitle'); if(h) h.textContent=p.title;
    }).catch(function(){});
  }
  var mapUrl='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent('K3 Plaza, Opposite 7/eleven Restaurant, Apata, Ibadan, Oyo State, Nigeria');
  document.querySelectorAll('span,p,div,li,address').forEach(function(el){
    if(el.children.length===0 && el.textContent.indexOf('K3 Plaza')>-1 && !el.classList.contains('intro') && el.textContent.trim().length<100){
      el.innerHTML='<a class="map-link" href="'+mapUrl+'" target="_blank" rel="noopener" aria-label="Get directions to Blu Geek Machines on Google Maps">'+esc(el.textContent)+' ↗</a>';
    }
  });
  var menuBtn=document.querySelector('.menu-btn');
  var menu=document.getElementById('siteMenu');
  if(menuBtn&&menu){
    menuBtn.addEventListener('click',function(e){e.stopPropagation();var open=menu.classList.toggle('open');menuBtn.setAttribute('aria-expanded',open?'true':'false');menuBtn.setAttribute('aria-label',open?'Close menu':'Open menu');});
    menu.addEventListener('click',function(e){if(e.target.closest('a')){menu.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');}});
    document.addEventListener('click',function(e){if(!menu.contains(e.target)&&e.target!==menuBtn){menu.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'){menu.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');}});
  }
})();
