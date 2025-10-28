import {BrowserRouter, Routes, Route } from "react-router"
import Home from "../pages/Home.tsx"
import Dashboard from "../pages/Dashboard.tsx"
import { AuthProvider } from "../context/AuthContext.tsx"
import Login from "../pages/Login.tsx"
import PrivateRoutes from "./PrivateRoutes.tsx"
import AppLayout from "../layout/AppLayout.tsx"
import Transaction from "../pages/Transactions.tsx"
import TransactionForms from "../pages/TransactionForms.tsx"
import {ToastContainer, type ToastContainerProps} from 'react-toastify'



const AppRoutes = () => {

    const toastConfig: ToastContainerProps = {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
        newestOnTop: true,
        closeOnClick: true,
        pauseOnFocusLoss: true,
        draggable: true,
        pauseOnHover: true,
        theme: 'colored'
    }

    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/login" element={<Login/>}/>

                    <Route element={<PrivateRoutes/>}>
                        <Route element={<AppLayout/>}>
                            <Route path="/dashboard" element={<Dashboard/>}/>
                            <Route path="/transacoes" element={<Transaction/>}/>
                            <Route path="/transacoes/nova" element={<TransactionForms/>}/>
                        </Route>   
                    </Route>

                   
                    <Route path="*" element={<h2>Pagina não encontrada</h2>}/>
                </Routes>
                <ToastContainer {...toastConfig}/>
            </BrowserRouter>
        </AuthProvider>

    )
}

export default AppRoutes