import React from 'react'
import './ProductCard.css'

 function ProductCard({ title, tag, description, price, imageUrl }) {
  
  const formatPrice = (value) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  }

  const handleBuyClick = () => {
    alert(`Você adicionou o produto: "${title}" ao carrinho!`)
  }

  return (
    <div className="product-card">
      <img src={imageUrl} alt={title} />
      <div className="product-info">
        <span className="product-tag">{tag}</span>
        <h3>{title}</h3>
        <p className="product-description">{description}</p>
        <div className="product-price-btn">
          <span className="product-price">{formatPrice(price)}</span>
          <button className="btn-buy" onClick={handleBuyClick}>Comprar</button>
        </div>
      </div>
    </div>
  )
}
export default ProductCard