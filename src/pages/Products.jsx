import { Link } from "react-router"

const PRODUCTS = [
 {
    id: 1,
    name: 'iphone',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis, suscipit enim non nesciunt, quaerat dolore quidem praesentium dolores incidunt ipsa iure inventore esse unde ea, cum dignissimos quasi doloribus iusto?',
    price: 100,
    image: 'https://picsum.photos/200/200'
 },
 {
    id: 2,
    name: 'samsung',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis, suscipit enim non nesciunt, quaerat dolore quidem praesentium dolores incidunt ipsa iure inventore esse unde ea, cum dignissimos quasi doloribus iusto?',
    price: 200,
    image: 'https://picsum.photos/200/200'
 },
 {
    id: 3,
    name: 'oppo',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis, suscipit enim non nesciunt, quaerat dolore quidem praesentium dolores incidunt ipsa iure inventore esse unde ea, cum dignissimos quasi doloribus iusto?',
    price: 300,
    image: 'https://picsum.photos/200/200'
 }
]
export default function Products() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-center my-5">
        List of Products
      </h1>
    <ul className="space-y-4 w-1/2 mx-auto">
        {PRODUCTS.map(product => (
          <li key={product.id} className="border-2 border-gray-200 rounded-lg p-4 flex flex-row items-center justify-between">
            <div className="flex flex-row">

            <div>
                <img src={product.image} alt={product.name} className="w-20 h-20 object-cover" />
            </div>
            <div>
              <h2 className="text-xl font-bold">{product.name}</h2>
              <p className="text-lg font-bold">${product.price}</p>
            </div>
            </div>
              <Link to={`/product/${product.id}`} className="bg-sky-400 px-2 rounded-lg text-white">View</Link>
          </li>
        ))}
    </ul>
    </div>
  )
}