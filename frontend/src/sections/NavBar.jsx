import {useState} from 'react'
import brandImage from '../../public/brandImage/freestocks-_3Q3tsJ01nc-unsplash.jpg'
function NavBar() {
const [isDark,setIsDark]=useState(false)
  return (
    <section id='navbar' className='text-center border-2 rounded-sm border-yellow-300 font-serif flex justify-around height-auto text-white  bg-slate-700 top-0 items-center'>
    
  {/* This is the 3Bx shopping brand Image part */}
<div className='text-center items-center ml-0 flex flex-col '>
<img src={brandImage} className='text-center rounded-2xl  mt-2  w-20 bg-slate-200' alt="The 3Bx shopping brand Image" />
<p className='text-center text-yellow-800 '>3Bx Shopping </p>
</div>

{/* The  searching bar*/}
<div>
    {/* The category selection  */}
    <select name="" id="">
        <option disabled selected>All Categories</option>
        <option value="clothes">Clothes</option>
        <option value='cosmetics'>Cosmetics</option>
        <option value='shoes'>Shoes</option>
        <options value='foods'>Foods</options>
        <option value="materials">Materials</option>
    </select>

    {/* search products input */}
    <label htmlFor="">
    <input type="text" placeholder='Search products'/>

    {/* The search Icon */}
    🔍
    </label>
    
</div>
{/* This is the changing bg color button */}
<div>
<button onClick={()=>setIsDark(!isDark)}>{isDark?"dark":"light"}</button>
</div>
{/* This is the Cart  */}
<div>
    <a href="">🛒</a>
</div>

{/* The signup and Login option */}
<div>
    {/* signup */}
    <a href="">SignUp</a>

    {/* Login */}
    <a href="">LogIn</a>
</div>
    </section>
  )
}

// Export the function
export default NavBar
