import { imageByName } from '../utils/imageByName.js'

export default function Card({name, desc, price, currency, tags=[], img}){
  const src = imageByName(name, img)
  return (
    <article className="card">
      <div className="img"><img src={src} alt={name} loading="lazy"/></div>
      <div style={{padding:'12px'}}>
        <h3>{name}</h3>
        <div className="desc">{desc}</div>
        <div className="tags">
          {tags.map((t,i)=>(<span key={i} className="tag">#{t}</span>))}
        </div>
        <div className="price" style={{marginTop:'8px'}}>{currency}{price.toFixed(2)}</div>
      </div>
    </article>
  )
}
