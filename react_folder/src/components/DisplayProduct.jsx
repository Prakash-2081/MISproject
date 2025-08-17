import React, { useContext } from 'react'
import style from '../style/DisplayProduct.module.css'
import { useContextApi } from '../store/AllContext'

const DisplayProduct = ({ mappedItem }) => {
  const { AddToCart } = useContext(useContextApi); // ✅ REMOVED handleDelete

  return (
    <div className="album py-5 bg-body-tertiary" >
      <div className="container">
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
          <div className="col">
            <div className={`card shadow-sm ${style.box}`}>
              <img src={mappedItem.image} alt={mappedItem.id} />
              <div className="card-body">
                <p className="card-text">Brand: {mappedItem.company}</p>
                <div className="d-flex justify-content-between align-items-center">
                  <div className="btn-group">
                    <button type="button" className="btn btn-sm btn-outline-secondary">{mappedItem.item_name}</button>
                    <button type="button" className="btn btn-sm btn-outline-secondary">Rs {mappedItem.original_price}</button>
                  </div>
                  <small className="text-body-secondary">Discount: {mappedItem.discount_percentage}%</small>
                </div>
                <div className={style.TwoBtnStyle} style={{ marginTop: '10px' }}>
                  <button className="btn btn-success" onClick={() => AddToCart(mappedItem._id)}>
                    Add to cart
                  </button>
                  {/* ✅ REMOVED: Delete button - only admins should delete from dashboard */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DisplayProduct