import { useParams, useNavigate } from "react-router"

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


export default function Product() {
    
    const params = useParams()
    const product = PRODUCTS.find(product => product.id === parseInt(params.id))

  return (
    <div>
      <h1 className="text-3xl font-bold underline">
        Product {product.name}
      </h1>
      <span>ID : {product.id}</span>
      <p>
        Price : ${product.price}
      </p>
      <img src={product.image} alt={product.name} />
      <p>
        {product.description}
      </p>

    </div>
  )
}