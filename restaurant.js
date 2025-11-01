// --- Simple SPA routing ---
    const sections = {home:document.getElementById('home'), menu:document.getElementById('menu'), contact:document.getElementById('contact')}
    function show(route){
      Object.values(sections).forEach(s=>s.classList.add('hidden'))
      if(sections[route]) sections[route].classList.remove('hidden')
      window.scrollTo({top:0,behavior:'smooth'})
    }
    // on load, route by hash
    function routeFromHash(){
      const h = location.hash.replace('#','') || 'home'
      show(h)
    }
    window.addEventListener('hashchange', routeFromHash)
    document.querySelectorAll('[data-route]').forEach(a=>a.addEventListener('click',()=>{}))
    routeFromHash()

    
    const hamb = document.getElementById('hambBtn')
    const navLinks = document.getElementById('navLinks')
    hamb && hamb.addEventListener('click', ()=>{
      navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex'
      navLinks.style.flexDirection = 'column'
      navLinks.style.background = 'white'
      navLinks.style.padding = '10px'
      navLinks.style.position = 'absolute'
      navLinks.style.right = '18px'
      navLinks.style.top = '64px'
      navLinks.style.borderRadius = '10px'
      navLinks.style.boxShadow = 'var(--shadow)'
    })

    
    const dishes = [
      {id:1,name:'Classic Burger',cat:'burgers',price:850,img:'images/burger.jpg'},
      {id:2,name:'Cheese Burger',cat:'burgers',price:950,img:'images/cheeseburger.jpg'},
      {id:3,name:'Margherita Pizza',cat:'pizzas',price:1200,img:'images/pizza.jpg'},
      {id:4,name:'Pepperoni Pizza',cat:'pizzas',price:1400,img:'images/ppizza.jpg'},
      {id:5,name:'Creamy Alfredo Pasta',cat:'pasta',price:950,img:'images/capasta.jpg'},
      {id:6,name:'Spicy Arrabbiata',cat:'pasta',price:900,img:'images/sa.jpg'},
      {id:7,name:'Chocolate Lava Cake',cat:'dessert',price:600,img:'images/dessert.jpg'},
      {id:8,name:'Tiramisu',cat:'dessert',price:650,img:'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=9'}
    ]

    const grid = document.getElementById('menuGrid')
    function renderMenu(items){
      grid.innerHTML = items.map(d=>`
        <div class="food-card">
          <img src="${d.img}" alt="${d.name}" />
          <div class="food-meta">
            <h4>${d.name}</h4>
            <div class="muted">Category: ${d.cat} · <span class="price">₨${d.price}</span></div>
          </div>
          <div><button class="cta" onclick="orderNow(${d.id})">Order</button></div>
        </div>
      `).join('')
    }

    function orderNow(id){
      const item = dishes.find(d=>d.id===id)
      alert(`Demo order: ${item.name} — Price ₨${item.price}. (This is a frontend demo)`)
    }

    // initial render all
    renderMenu(dishes)

    // filters
    document.getElementById('filters').addEventListener('click', (e)=>{
      const f = e.target.getAttribute('data-filter')
      if(!f) return
      if(f==='all') renderMenu(dishes)
      else renderMenu(dishes.filter(d=>d.cat===f))
    })

    // small enhancement: close mobile menu when navigating
    document.querySelectorAll('[data-route]').forEach(el=>el.addEventListener('click', ()=>{ if(window.innerWidth<=900) navLinks.style.display='none'}))