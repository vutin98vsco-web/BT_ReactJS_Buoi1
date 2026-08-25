import Header from './Header.jsx'
import Banner from './Banner.jsx'
import ItemList from './ItemList.jsx'
import Footer from './Footer.jsx'
import './layout.css'

function BaiTapThucHanhLayout() {
  return (
    <div className="page-layout d-flex flex-column min-vh-100">
      <Header />

      <main className="container page-content flex-grow-1">
        <Banner />
        <ItemList />
      </main>

      <Footer />
    </div>
  )
}

export default BaiTapThucHanhLayout
