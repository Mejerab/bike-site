import { useEffect, useState } from "react"

function App() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');
  const [order, setOrder] = useState(1);
  const [company, setCompany] = useState('all');
  console.log(data, company);
  
  const handleClick = () => {
    const input = document.getElementById('input').value;
    setSearch(input);
  }
  const handleSelect = () => {
    const select = document.getElementById('select').value;
    setOrder(select);
  }
  const handleCompany = () =>{
    const company = document.getElementById('company').value;
    console.log(company);
    setCompany(company);
  }

  useEffect(() => {
    fetch(`http://localhost:3000/datas?search=${search}&order=${order}&company=${company}`)
      .then(res => res.json())
      .then(data => setData(data))
  }, [search, order, company])
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
              <li className="font-medium"><a>Home</a></li>
              <li className="font-medium"><a>About Us</a></li>
              <li className="font-medium"><a>Bikes</a></li>
            </ul>
          </div>
          <a className="btn btn-ghost text-xl">Bike Hunter</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li className="font-medium"><a>Home</a></li>
            <li className="font-medium"><a>About Us</a></li>
            <li className="font-medium"><a>Bikes</a></li>
          </ul>
        </div>
        <div className="navbar-end">
          <a className="btn">Buy Now</a>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto">
        {/* Search */}
        <section className="mt-12 w-full flex items-center gap-x-5">
          <div className="space-x-2 w-6/12">
            <input id="input" type="text" className="input p-3 focus:outline-0 rounded-full w-2/5" placeholder="Type model" />
            <button onClick={handleClick} className="btn rounded-full">Search</button>
          </div>
          <div className="ml-auto flex items-center gap-x-12">
            <div className="flex items-center gap-x-2">
              <h4 className="font-medium">Price Sorting:</h4>
              <select onChange={handleSelect} className="select rounded-full w-fit focus:outline-0" id="select">
                <option autoFocus value={'asc'}>Ascending</option>
                <option value={'dsc'}>Descending</option>
              </select>
            </div>
            <div className="flex items-center gap-x-2">
              <h4 className="font-medium">Company Selection:</h4>
              <select onChange={handleCompany} defaultValue={'Choose One'} className="select rounded-full w-fit focus:outline-0" id="company">
                <option autoFocus value='all'>All</option>
                <option value='Yamaha'>Yamaha</option>
                <option value='Honda'>Honda</option>
                <option value='KTM'>KTM</option>
                <option value='Suzuki'>Suzuki</option>
                <option value='Hero'>Hero</option>
                <option value='Bajaj'>Bajaj</option>
                <option value='Royal Enfield'>Royal Enfield</option>
                <option value='TVS'>TVS</option>
                <option value='Kawasaki'>Kawasaki</option>
              </select>
            </div>
          </div>
        </section>

        {/* Bikes */}
        <section className="p-12 grid grid-cols-3 gap-y-8">
          { data.length?
            data.map(item =>
              <div key={item.id} className="card bg-base-100 w-[360px] shadow-sm border border-gray-300">
                <figure>
                  <img
                    className="h-[200px] object-contain"
                    src={item.image}
                    alt="Shoes" />
                </figure>
                <div className="card-body">
                  <h2 className="card-title">Model: {item.model}</h2>
                  <p className="font-medium text-lg">Price: {item.price} BDT</p>
                  <p className="font-medium text-lg">Company: {item.company}</p>
                  <p className="font-medium text-lg">Bike Type: {item.type}</p>
                  <div className="card-actions justify-end">
                    <button className="btn btn-primary">Buy Now</button>
                  </div>
                </div>
              </div>
            ) : <div className="h-full col-span-3 flex items-center justify-center text-red-500">No results found.</div>
          }
        </section>

      </div>
      {/* Footer */}
      <footer className="footer sm:footer-horizontal bg-base-200 text-base-content p-10">
        <aside>
          <h4 className="text-2xl font-semibold">Bike Hunter</h4>
          <p>
            ACME Industries Ltd.
            <br />
            Providing reliable tech since 1992
          </p>
        </aside>
        <nav>
          <h6 className="footer-title">Services</h6>
          <a className="link link-hover">Branding</a>
          <a className="link link-hover">Design</a>
          <a className="link link-hover">Marketing</a>
          <a className="link link-hover">Advertisement</a>
        </nav>
        <nav>
          <h6 className="footer-title">Company</h6>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Jobs</a>
          <a className="link link-hover">Press kit</a>
        </nav>
        <nav>
          <h6 className="footer-title">Legal</h6>
          <a className="link link-hover">Terms of use</a>
          <a className="link link-hover">Privacy policy</a>
          <a className="link link-hover">Cookie policy</a>
        </nav>
      </footer>
    </div>
  )
}

export default App
