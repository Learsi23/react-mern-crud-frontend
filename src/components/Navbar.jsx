import {NavLink} from 'react-router-dom'
import {PlusIcon} from 'lucide-react'



const Navbar = () => {
  return (
 <header className='navbar bg-base-300 py-8'>
       <div className='flex items-center justify-between w-full max-w-250 mx-auto'>
        <NavLink className='text-3xl font-bold' to='/'>
            TodaApp
         </NavLink>
        <NavLink className='btn btn-soft btn-primary text-[1.1em]' to='/createnote'> 
            <PlusIcon/> 
            Crear una nota
        </NavLink>
    </div>
 </header>
  )
}

export default Navbar