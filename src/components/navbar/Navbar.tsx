import { MagnifyingGlassIcon, ShoppingCartIcon, UserIcon } from "@phosphor-icons/react"
import { Link } from "react-router-dom"


function Navbar() {
    return (
        <>
            <div className="w-full flex justify-center py-5 bg-indigo-900 text-white">

                <div className="container flex justify-between text-lg">

                    <Link to="/home">
                    <div className="flex items-center">
                        <img src='https://ik.imagekit.io/lefcc/Farmacia%20-%20Front/cruzFarm.png' alt="Logo farmacia" className='w-35'/>
                        </div>
                    </Link>

                    <div className="flex items-center gap-2 w-2/6">
                        <input type="text"
                            className='bg-white rounded-2xl border border-slate-700 text-black py-3 px-4 w-full'
                            placeholder='Procurar'/>

                        <button className='rounded-lg py-2 px-3 cursor-pointer bg-cyan-600 border hover:bg-cyan-800'>
                            <MagnifyingGlassIcon size={16} color="#FFFFFF"/>
                        </button>
                    </div>

                    <div className=" text-white flex items-center gap-3">
                        <Link to='/categorias' className='hover:underline'>Categorias</Link>
                        <Link to='/cadastrarcategoria' className='hover:underline'>Cadastrar Categoria</Link>
                    </div>

                    <div className="flex items-center gap-4">
                        <UserIcon size={30} color="#FFFFFF" />
                        <ShoppingCartIcon size={30} color="#FFFFFF" />
                    </div>

                </div>
            </div>
        </>
    )
}

export default Navbar