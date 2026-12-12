import { BrowserRouter, Routes, Route } from 'react-router';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import { AuthProvider } from './context/AuthContext';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import ProductsPage from './pages/ProductsPage';
import ProductsFormPage from './pages/ProductsFormPage';
import ProtectedRoute from './ProtectedRoute';
import Navbar from './components/Navbar';
import { ProductsProvider } from './context/ProductContext';
import NotFound from './pages/NotFound';
import OrdersPage from './pages/OrdersPage';
import AllProductsPage from './pages/AllProductsPage';
import Cart from './components/Cart';
import SalesPage from './pages/SalesPage';
import AdminRoute from './AdminRoute';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { OrdersProvider } from './context/OrderContext';
import IdValidator from './context/idValidator';

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <ProductsProvider>
                    <OrdersProvider>
                        <main className="container mx-auto px-10">
                            <Navbar />
                            <ToastContainer
                                position="top-right"
                                autoClose={3000}
                                limit={3}
                                hideProgressBar={false}
                                theme="light"
                            />
                            <Routes>
                                {/* Rutas públicas */}
                                <Route path="/" element={<HomePage />} />
                                <Route path="/login" element={<LoginPage />} />
                                <Route path="/register" element={<RegisterPage />} />

                                {/* Sección de rutas protegidas */}
                                <Route element={<ProtectedRoute />}>
                                    <Route path="/profile" element={<ProfilePage />} />
                                    <Route path="/products" element={<ProductsPage />} />
                                    <Route path="/orders" element={<OrdersPage />} />
                                    <Route path="/getallproducts" element={<AllProductsPage />} />
                                    <Route path="/cart" element={<Cart />} />
                                    <Route path="/sale" element={<SalesPage />} />

                                    {/* Rutas solo para el administrador */}
                                    <Route element={<AdminRoute />}>
                                        <Route path="/add-product" element={<ProductsFormPage />} />
                                        <Route
                                            path="/products/:id"
                                            element={
                                                <IdValidator>
                                                    <ProductsFormPage />
                                                </IdValidator>
                                            }
                                        />
                                    </Route>
                                </Route>

                                {/* Sección para rutas no definidas en la app */}
                                <Route path="*" element={<NotFound />} />
                            </Routes>
                        </main>
                    </OrdersProvider>
                </ProductsProvider>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
