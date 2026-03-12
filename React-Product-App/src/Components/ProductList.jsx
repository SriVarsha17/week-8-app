import React from 'react'
import { useNavigate } from 'react-router'
import { useEffect,useState } from 'react'
import Product from './Product'
export default function ProductList() {
    let [products,setProducts]=useState([])
    let [loading,setLoading]=useState(false)
    let [error, setError] = useState(null)
    let [search, setSearch] = useState("")
    const navigate=useNavigate()
    // navigate to product compnent
    const gotoProduct=(productObj)=>
    {
        //navigation logic
        // while navigating ,transfer product onj too
        navigate('/product',{state:{product:productObj}})
    }

   
    const filteredProducts = products.filter(product =>
  product.category.includes(search))

    useEffect(()=>{
        async function getProducts(){
            try{
            setLoading(true)
            let res=await fetch("https://fakestoreapi.com/products?limit=20")
            if(res.status===200){
                let productsData=await res.json()
                setProducts(productsData)
            }
            else{
            throw new Error("faield to fecth")
            
        }}
        catch(err){
            setError(err)
        }
        finally{
            setLoading(false)
        }
    }
    getProducts()},[])
    if(loading===true){
        return <p className='text-red-500 text-center text-2x'>loading</p>
    }
    if(error){
        return <p className='text-red-500 text-center text-2x'>{error.message}</p>
    }
  return (
    <div className='text-center'>
            <input type="search" placeholder='search catgory' value={search} onChange={(e) => setSearch(e.target.value)} className="p-1 m-2 border-2"/>
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 text-center mt-10'>
        
        {
            filteredProducts.map((productObj)=>{
                return(<div onClick={()=>gotoProduct(productObj)} key={productObj.id} className='shadow-md cursor-pointer rounded-2xl bg-gray-100'>
                    <img src={productObj.image} alt="" className='h-44 object-contain block mx-auto mb-10'/>
                    <p>{productObj.title}</p>
                </div>)
            })
        }
    </div>
    </div>
  )
}