import { QRCodeSVG } from 'qrcode.react'

export default function QRPage(){
  const url = typeof window !== 'undefined' ? window.location.origin : ''
  return (
    <section className="container">
      <h2 style={{margin:'10px 0 8px'}}>QR Code</h2>
      <p className="small">Scan to open this menu on your phone.</p>
      <div className="qr card" style={{padding:'16px'}}>
        <QRCodeSVG value={url} size={220} level="M" includeMargin />
      </div>
      <div className="small" style={{textAlign:'center'}}>{url}</div>
    </section>
  )
}
