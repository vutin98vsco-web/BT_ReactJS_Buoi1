import Item from './Item.jsx'

const items = [
  {
    id: 1,
    imageLabel: '500 × 325',
    title: 'Card title',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque.',
  },
  {
    id: 2,
    imageLabel: '500 × 325',
    title: 'Card title',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto.',
  },
  {
    id: 3,
    imageLabel: '500 × 325',
    title: 'Card title',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque.',
  },
  {
    id: 4,
    imageLabel: '500 × 325',
    title: 'Card title',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto.',
  },
]

function ItemList() {
  return (
    <section className="row g-4" id="services" aria-label="Services">
      {items.map((item) => (
        <div className="col-12 col-sm-6 col-lg-3" key={item.id}>
          <Item {...item} />
        </div>
      ))}
    </section>
  )
}

export default ItemList
