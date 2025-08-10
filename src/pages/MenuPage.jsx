import data from '../data/menu.json'
import Card from '../components/Card.jsx'

export default function MenuPage(){
  return (
    <section className="container">
      <h2 style={{margin:'10px 0 8px'}}>Menu</h2>
      {data.sections.map((sec, i)=>(
        <div key={i} style={{margin:'12px 0 24px'}}>
          <h3 style={{margin:'0 0 10px'}}>{sec.name}</h3>
          <div className="grid">
            {sec.items.map((it, j)=>(
              <Card key={j} {...it} currency={data.currency}/>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
