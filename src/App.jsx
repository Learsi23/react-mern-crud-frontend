import { Routes, Route } from "react-router-dom"
import HomePage from "./pages/HomePage"
import CreateNotePage from "./pages/CreateNotePage"
import EditNotePage from "./pages/EditNotePage"
import { ToastContainer} from 'react-toastify';


function App() {

  return (
    <div className="mx-auto grig-cols-[auto_1fr_auto]">
         <Routes>
           <Route path="/" element={<HomePage />} />
           <Route path="/createnote" element={<CreateNotePage />} />
           <Route path="/edit/:id" element={<EditNotePage />} />
         </Routes>
         <ToastContainer 
         position="bottom-right"
         autoClose={4000}
         hideProgressBar={false}
         newestOnTop={false}
         closeOnClick
         rtl={false}
         pauseOnFocusLoss
         draggable
         pauseOnHover
         theme="light"
         />
    </div>
  )
}

export default App
