import { slugify, imageByName } from '../utils/imageByName.js'
import data from '../data/menu.json'

export default function Gallery(){
  // derive gallery from all item names
  const names = data.sections.flatMap(sec => sec.items.map(it => it.name))
  const imgs = names.map(n => imageByName(n))
  return (
    <section className="container">
      <h2 style={{margin:'10px 0 8px'}}>Gallery</h2>
      <div className="gallery">
        {imgs.map((src,i)=>(
          <figure key={i} className="tile">
            <img src={src} alt={"Photo "+(i+1)} loading="lazy"/>
            <figcaption className="cap">{names[i]}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
