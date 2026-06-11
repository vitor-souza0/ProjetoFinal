import React from 'react'
import './Footer.css'

 function Footer({companyName, year}) {
  return (
    <footer>
      <div className="container">
        <p>&copy; {year} {companyName}. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}
export default Footer