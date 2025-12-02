import { FacebookLogoIcon, InstagramLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react"

function Footer() {

  let data = new Date().getFullYear()

  return (
    <>
      <div className="flex justify-center bg-indigo-900 text-white">
        <div className="container flex flex-col items-center py-4">
          <p className="text-xl font-bold">
            Farmácia Letícia | Copyright: {data}
          </p>
          <p className="text-lg font-semibold">Acesse minhas Redes Sociais</p>
          <div className="flex gap-2">
            <a href="https://www.linkedin.com/in/leticiafccampos/">
              <LinkedinLogoIcon size={30}/>
            </a>
            <a href="https://www.instagram.com/leticiafccampos/">
              <InstagramLogoIcon size={30}/>
            </a>
            <a href="https://www.facebook.com/leiiite">
              <FacebookLogoIcon size={30}/>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}

export default Footer