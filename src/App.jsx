import './App.css'
import Navbar from './components/navbar/navbar';
import Home from './pages/home';
import About from './pages/about';
import Contact from './pages/contact';
import Menu from './pages/menu';
import Shop from './pages/shop';
import LoginForm from './components/login-form/login-form';
import { Route, Routes } from "react-router";
import { MainContext } from './utils/context';
import RegisterForm from './components/register-form/register-form';

function App() {
  return(
    
    <>
            <MainContext.Provider value={"/"}>
                <Navbar /> 
                <Routes>
                    <Route path="/" element={<Home />}></Route>
                    <Route path="/about" element={<About />}></Route>
                    <Route path="/contact" element={<Contact />}></Route>
                    <Route path="/menu" element={<Menu />}></Route>
                    <Route path="/shop" element={<Shop />}></Route>
                    <Route path="/loginForm" element={<LoginForm />}></Route>
                    <Route path="/registerForm" element={<RegisterForm />}></Route>
                </Routes>
            </MainContext.Provider>
        </>
  )
}

export default App
