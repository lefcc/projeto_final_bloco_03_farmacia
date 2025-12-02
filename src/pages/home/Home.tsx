function Home() {
  return (
    <div className="flex bg-cyan-100 justify-center h-[80vh]"> {/*  */}

      <div className="container grid grid-cols-1 sm:grid-cols-2 py-4">

        <div className="flex flex-col gap-4 justify-center items-center text-black">
          
          <h2 className="text-5xl font-bold">Seja bem vinde!</h2>

          <p className="text-xl font-semibold">Aqui você encontra Medicamentos e Cosméticos!!!</p>

          <div className="rounded text-white py-2 w-1/3 cursor-pointer bg-indigo-800
             hover:bg-indigo-900 flex justify-center">
            Cadastrar Produto
          </div>
        </div>
        
        <div className="flex justify-center">
        <img src="https://ik.imagekit.io/lefcc/Farmacia%20-%20Front/atend.png"
          className="w-2/3 max-w-96 m-auto" alt="Imagem da página home" />
        </div>
      </div>
    </div>
  )
}

export default Home