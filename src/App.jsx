import './App.css'
import { Banner } from './Components/Banner/Banner'
import { Card } from './Components/Card/Card'

//1. Crear una funcion, darle el nombre y exportar
//2. Retornar html
//3. Agregar logica de JS, si es necesario 

const App = () => {
  return (
    <>
      <Banner subtitle='Soy un subtitulo' title='Soy un titulo' button='Click me' cancelButton='Cancel'></Banner>
      <Banner subtitle='Soy otro subtitulo' title='Soy otro titulo' button='Click me too'></Banner>
      <Banner subtitle='Soy un tercer subtitulo' title='Soy un tercer titulo' button='Click me three times'></Banner>

      <div className='cards'>
        <Card productName='Producto 1' productPrice='$10.000' productDescription='Descripción del producto 1' image='https://exitocol.vtexassets.com/arquivos/ids/32093505/MILO-MILO-ACTIV-GO-440-gr-3567834_a.jpg?v=639021195301500000'></Card>
        <Card productName='Producto 2' productPrice='$20.000' productDescription='Descripción del producto 2'image= 'https://http2.mlstatic.com/D_Q_NP_2X_882861-MLA96148224281_102025-T.webp'></Card>
        <Card productName='Producto 3' productPrice='$30.000' productDescription='Descripción del producto 3'image= 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/488467637.jpg?k=832f459b30d57928371d815541c1651caad6a4ae3ec858c84690916c5ef71a26&o='></Card>
      </div>
    </>
  )
}

export default App
