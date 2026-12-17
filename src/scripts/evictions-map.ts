import records from '../data/evictions.json';

const W=288, H=288;
// Simplified outline, in longitude/latitude. This is a schematic, not a street map.
const coastlines = [
  [[6.7,45.1],[7.0,45.6],[7.1,45.9],[7.7,45.9],[8.2,46.4],[8.8,46.0],[9.2,46.5],[10.0,46.3],[10.5,46.8],[11.3,47.0],[12.1,46.7],[12.6,46.6],[13.2,46.5],[13.7,46.1],[13.6,45.7],[12.5,45.6],[12.2,45.0],[12.3,44.5],[13.1,43.7],[13.6,43.5],[14.0,42.7],[14.8,42.1],[15.9,41.9],[16.2,41.7],[15.9,41.5],[16.8,41.1],[17.6,40.5],[18.5,40.1],[18.4,39.8],[17.9,40.0],[17.1,40.5],[16.5,40.1],[16.5,39.5],[17.1,39.0],[16.7,38.8],[16.1,38.1],[15.7,38.0],[15.6,38.2],[15.8,38.6],[15.7,39.2],[15.3,39.9],[15.0,40.1],[14.8,40.5],[14.2,40.7],[13.8,41.2],[12.9,41.4],[12.1,41.9],[11.7,42.4],[11.1,42.5],[10.7,43.0],[10.3,43.7],[9.8,44.1],[9.0,44.4],[8.3,44.0],[7.5,43.8],[7.1,44.2],[7.0,44.7],[6.7,45.1]],
  [[12.4,38.0],[13.0,38.2],[14.3,38.0],[15.6,38.2],[15.1,37.4],[15.1,36.7],[14.4,36.8],[13.3,37.4],[12.4,37.6],[12.4,38.0]],
  [[8.0,40.9],[8.3,41.1],[9.3,41.2],[9.6,40.7],[9.6,39.4],[9.2,39.1],[8.5,38.9],[8.2,39.4],[8.4,40.0],[8.0,40.6],[8.0,40.9]]
];
const point = (lon:number,lat:number):[number,number] => [14+(lon-6.3)/12.6*(W-28),12+(47.3-lat)/11.1*(H-24)];

export function renderEvictionsMap(container:HTMLElement){
  const node=<K extends keyof HTMLElementTagNameMap>(tag:K,classname='',content='')=>{
    const e=document.createElement(tag);if(classname)e.className=classname;if(content)e.textContent=content;return e;
  };
  const top=node('div','evictions-layout');
  const stage=node('div','evictions-map');
  const canvas=node('canvas');canvas.width=W;canvas.height=H;canvas.setAttribute('aria-hidden','true');stage.append(canvas);
  const items=node('div','evictions-list');items.setAttribute('aria-label','Spazi documentati');
  const detail=node('div','evictions-detail');detail.setAttribute('aria-live','polite');
  const pins:HTMLButtonElement[]=[];const rows:HTMLButtonElement[]=[];
  let selected=1;
  function paint(){
    const ctx=canvas.getContext('2d');if(!ctx)return;
    ctx.fillStyle='#080808';ctx.fillRect(0,0,W,H);
    ctx.fillStyle='#242424';for(let y=5;y<H;y+=8)for(let x=5;x<W;x+=8)ctx.fillRect(x,y,1,1);
    ctx.strokeStyle='#687965';ctx.fillStyle='#202e1d';ctx.lineWidth=1;
    for(const boundary of coastlines){
      ctx.beginPath();boundary.forEach(([lon,lat],i)=>{const [x,y]=point(lon,lat);i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.closePath();ctx.fill();ctx.stroke();
    }
    records.forEach((r,i)=>{
      const [x,y]=point(r.anchor[0],r.anchor[1]);const [px,py]=r.pin;
      ctx.strokeStyle=i===selected?'#ff2bbd':'#637763';ctx.lineWidth=i===selected?1.8:1;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(px*W,py*H);ctx.stroke();
      ctx.fillStyle=i===selected?'#ff2bbd':'#39ff14';ctx.fillRect(x-2,y-2,4,4);
    });
  }
  function select(index:number){
    selected=index;
    records.forEach((r,i)=>{for(const b of [pins[i],rows[i]]) b?.setAttribute('aria-pressed',String(i===index))});
    const r=records[index];
    const head=node('div','evictions-detail-heading');head.append(node('strong','',r.name),node('span','evictions-date',r.dates));
    const place=node('div','evictions-place',r.city+' · '+r.place);
    const kind=node('div','evictions-kind',r.kind);
    const links=node('div','evictions-links');
    for(const [label,url] of r.sources){const link=node('a','',label+' ↗');link.href=url;link.target='_blank';link.rel='noopener noreferrer';links.append(link)}
    detail.replaceChildren(head,place,kind,links);paint();
  }
  records.forEach((r,i)=>{
    const pin=node('button','eviction-pin'+(r.kind.startsWith('Evacuazione')?' evacuation':''),String(i+1));
    pin.type='button';pin.style.left=(r.pin[0]*100)+'%';pin.style.top=(r.pin[1]*100)+'%';
    pin.setAttribute('aria-label',r.name+' — '+r.city+' — '+r.dates);
    pin.addEventListener('click',()=>select(i));stage.append(pin);pins.push(pin);
    const row=node('button','eviction-row');row.type='button';
    row.append(node('span','eviction-number',String(i+1).padStart(2,'0')),node('span','eviction-name',r.name),node('span','eviction-year',String(r.year)));
    row.addEventListener('click',()=>select(i));items.append(row);rows.push(row);
  });
  const caption=node('p','caption','7 spazi documentati · seleziona un punto o un nome. Posizioni schematiche, con richiami per i luoghi vicini.');
  top.append(stage,items);container.append(top,detail,caption);select(selected);
}
