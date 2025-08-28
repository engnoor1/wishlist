import React, { useMemo, useState, useEffect } from 'react'

export default function App() {
  // Theme (bonus 2): dark/light toggle
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme-dark')
    return saved ? JSON.parse(saved) : false
  })
  useEffect(() => {
    const root = document.documentElement
    if (dark) root.classList.add('dark')
    else root.classList.remove('dark')
    localStorage.setItem('theme-dark', JSON.stringify(dark))
  }, [dark])

  // Products are managed with useState INSIDE THIS SINGLE COMPONENT (as requested)
  const [items, setItems] = useState(() => [
    {
      id: crypto.randomUUID(),
      name: 'Hollow Port',
      subtitle: 'Awesome yellow t‑shirt',
      price: 39.11,
      inStock: true,
      image: 'https://images.unsplash.com/photo-1520975922215-c4e24bb7f2e9?w=400&q=60&auto=format&fit=crop'
    },
    {
      id: crypto.randomUUID(),
      name: 'Circular Sienna',
      subtitle: 'Awesome white t‑shirt',
      price: 24.89,
      inStock: true,
      image: 'https://images.unsplash.com/photo-1520975859266-7b1ccab5f7aa?w=400&q=60&auto=format&fit=crop'
    },
    {
      id: crypto.randomUUID(),
      name: 'Realm Bone',
      subtitle: 'Awesome black t‑shirt',
      price: 22.00,
      inStock: false,
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=60&auto=format&fit=crop'
    }
  ])

  // Modal state (bonus 1): Add Item
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    name: '', subtitle: '', price: '', image: '', inStock: 'true'
  })

  const total = useMemo(() => items.reduce((sum, it) => sum + it.price, 0), [items])

  const remove = (id) => setItems(prev => prev.filter(p => p.id !== id))
  const clearAll = () => setItems([])

  const addItem = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return alert('Name is required')
    const priceNum = Number(form.price)
    if (isNaN(priceNum) || priceNum <= 0) return alert('Enter a valid price > 0')

    const newItem = {
      id: crypto.randomUUID(),
      name: form.name.trim(),
      subtitle: form.subtitle.trim() || '—',
      price: Math.round(priceNum * 100) / 100,
      inStock: form.inStock === 'true',
      image: form.image.trim() || 'https://picsum.photos/seed/wishlist/300/200'
    }
    setItems(prev => [newItem, ...prev])
    setOpen(false)
    setForm({ name: '', subtitle: '', price: '', image: '', inStock: 'true' })
  }

  const handleCart = (it) => {
    if (!it.inStock) return
    alert(`Added “${it.name}” to cart!`)
  }

  return (
    <div className="container">
      <div className="header">
        <div>
          <div className="h1">Your Wishlist</div>
          <div className="subtle">There {items.length === 1 ? 'is' : 'are'} {items.length} {items.length === 1 ? 'product' : 'products'} in this list</div>
        </div>

        <div className="controls">
          <button className="button ghost small" onClick={() => setDark(d => !d)}>
            {dark ? 'Light Mode' : 'Dark Mode'}
          </button>
          <button className="button primary small" onClick={() => setOpen(true)}>+ Add Item</button>
          <button className="button danger small" onClick={clearAll} disabled={!items.length}>Remove All</button>
        </div>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr className="row">
              <th className="th">Product</th>
              <th className="th">Price</th>
              <th className="th">Stock Status</th>
              <th className="th">Action</th>
              <th className="th" style={{width: 60}}></th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 && (
              <tr className="row">
                <td className="td" colSpan={5}>
                  <div className="empty">Your wishlist is empty. Click “Add Item” to insert a product.</div>
                </td>
              </tr>
            )}
            {items.map((it) => (
              <tr className="row" key={it.id}>
                <td className="td">
                  <div className="productCell">
                    <img className="thumb" src={it.image} alt={it.name} />
                    <div>
                      <div className="title">{it.name}</div>
                      <div className="caption">{it.subtitle}</div>
                    </div>
                  </div>
                </td>
                <td className="td"><div className="price">${it.price.toFixed(2)}</div></td>
                <td className="td">
                  {it.inStock ? (
                    <span className="pill instock"><span className="dot" /> IN STOCK</span>
                  ) : (
                    <span className="pill out"><span className="dot" /> STOCK OUT</span>
                  )}
                </td>
                <td className="td">
                  <div className="actions">
                    {it.inStock ? (
                      <button className="button primary small" onClick={() => handleCart(it)}>Add to Cart</button>
                    ) : (
                      <button className="button gray small" onClick={() => alert('We will contact you soon 🙂')}>Contact Us</button>
                    )}
                  </div>
                </td>
                <td className="td" style={{textAlign:'right'}}>
                  <button className="iconBtn" title="Remove item" onClick={() => remove(it.id)}>✕</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="footerBar">
          <div className="subtle">Total items: {items.length}</div>
          <div className="title">Total: ${total.toFixed(2)}</div>
        </div>
      </div>

      {open && (
        <div className="modalBackdrop" onClick={(e) => e.target.classList.contains('modalBackdrop') && setOpen(false)}>
          <div className="modal" role="dialog" aria-modal="true">
            <h2>Add a product</h2>
            <form className="form" onSubmit={addItem}>
              <div>
                <label className="subtle">Name</label>
                <input className="input" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} placeholder="Product name" />
              </div>
              <div>
                <label className="subtle">Subtitle</label>
                <input className="input" value={form.subtitle} onChange={e => setForm(f => ({...f, subtitle: e.target.value}))} placeholder="Short description" />
              </div>
              <div>
                <label className="subtle">Price</label>
                <input className="input" value={form.price} onChange={e => setForm(f => ({...f, price: e.target.value}))} placeholder="e.g. 19.99" />
              </div>
              <div>
                <label className="subtle">Image URL</label>
                <input className="input" value={form.image} onChange={e => setForm(f => ({...f, image: e.target.value}))} placeholder="https://..." />
              </div>
              <div>
                <label className="subtle">Stock</label>
                <select className="select" value={form.inStock} onChange={e => setForm(f => ({...f, inStock: e.target.value}))}>
                  <option value="true">In stock</option>
                  <option value="false">Out of stock</option>
                </select>
              </div>

              <div style={{display:'flex', gap:10, justifyContent:'flex-end', marginTop: 4}}>
                <button type="button" className="button ghost" onClick={() => setOpen(false)}>Cancel</button>
                <button type="submit" className="button primary">Add to Wishlist</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
