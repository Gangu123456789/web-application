async function load() {
  const res = await fetch('/api/data');
  const data = await res.json();

  document.getElementById('title').innerText = data.site_overview.name;
  document.getElementById('desc').innerText = data.site_overview.description;

  const container = document.getElementById('solutions');
  data.solutions_catalog.forEach(cat=>{
    cat.services.forEach(svc=>{
      const el = document.createElement('div');
      el.className='card';
      el.innerHTML=`<h3>${svc.title}</h3>
        <p>${svc.short_description}</p>
        <ul>${(svc.key_features||[]).map(f=>`<li>${f}</li>`).join('')}</ul>
        <button class='btn'>${svc.cta_text||'Learn more'}</button>`;
      container.appendChild(el);
    });
  });

  if(data.blog_summaries){
    const blogs = document.getElementById('blogs');
    blogs.innerHTML='<h2>Insights & Blogs</h2>' + data.blog_summaries.map(b=>`<div class='blog'><h3>${b.title}</h3><p>${b.summary}</p><small>${b.read_time}</small></div>`).join('');
  }
}
load();
