export default function Header({tab,setTab}){
  return (
    <header className="header">
      <div className="container">
        <div className="brand">
          <img src="/favicon.svg" width="28" height="28" alt=""/>
          <h1>Harmony Kitchen <span className="badge">Bonn</span></h1>
        </div>
        <nav className="nav">
          {['Menu','Gallery','QR'].map(t => (
            <button key={t} className={'btn ' + (tab===t ? 'active' : '')} onClick={()=>setTab(t)}>{t}</button>
          ))}
        </nav>
      </div>
    </header>
  )
}
