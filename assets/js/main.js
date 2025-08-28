
// Cart and theme (works across pages)
(function(){
  const cartKey = 'em_cart_v1';
  window.getCart = function(){ return JSON.parse(localStorage.getItem(cartKey) || '[]'); };
  window.saveCart = function(c){ localStorage.setItem(cartKey, JSON.stringify(c)); };
  window.addToCart = function(id, name, price){
    const cart = getCart();
    const found = cart.find(i=>i.id===id);
    if(found) found.qty += 1; else cart.push({id,name,price,qty:1});
    saveCart(cart);
    alert(name + ' added to cart');
  };
  window.clearCart = function(){ localStorage.removeItem(cartKey); };
  window.populateCartTable = function(tableSelector, totalSelector){
    const cart = getCart();
    const tbody = document.querySelector(tableSelector + ' tbody');
    if(!tbody) return;
    tbody.innerHTML = '';
    let total = 0;
    if(cart.length===0){ tbody.innerHTML = '<tr><td colspan="4" class="text-muted">Your cart is empty.</td></tr>'; }
    else{
      cart.forEach(item=>{
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${item.name}</td><td>₹${item.price}</td><td>${item.qty}</td><td>₹${item.price*item.qty}</td>`;
        tbody.appendChild(tr);
        total += item.price*item.qty;
      });
    }
    const totEl = document.querySelector(totalSelector);
    if(totEl) totEl.textContent = '₹' + total;
  };
  // theme
  const themeKey = 'em_theme_v1';
  function applyTheme(t){
    if(t==='dark'){ document.body.classList.add('bg-dark','text-light'); document.body.classList.remove('bg-light'); }
    else{ document.body.classList.remove('bg-dark','text-light'); document.body.classList.add('bg-light'); }
    localStorage.setItem(themeKey,t);
  }
  const saved = localStorage.getItem(themeKey) || 'light'; applyTheme(saved);
  window.toggleTheme = function(){ const now = localStorage.getItem(themeKey)==='light' ? 'dark' : 'light'; applyTheme(now); };
})();
