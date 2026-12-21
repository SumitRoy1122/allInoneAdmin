import {
    BrowserRouter,
    Routes,
    Route
} from 'react-router-dom';

import AdminLayout from './layouts/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import PostList from './pages/posts/PostList';
import PostForm from './pages/posts/PostForm';
import PageList from './pages/pages/PageList';
import UserList from './pages/users/UserList';
import CategoryList from './pages/categories/CategoryList';
import ProductList from './pages/products/ProductList';
import ProductForm from './pages/products/ProductForm';
import ThemeSettings from './pages/theme/ThemeSettings';
import SliderList from './pages/theme/SliderList';
import MenuList from './pages/theme/MenuList';
import MenuBuilder from './pages/theme/MenuBuilder';
import OrderList from './pages/orders/OrderList';
function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* Login */}
                <Route
                    path="/login"
                    element={<Login />}
                />

                {/* Protected Admin */}
                <Route element={<ProtectedRoute />}>

                    <Route
                        path="/admin"
                        element={<AdminLayout />}
                    >

                        <Route
                            index
                            element={<Dashboard />}
                        />
                         <Route
                            path="posts"
                            element={<PostList />}
                        />
                         <Route
                            path="posts/create"
                            element={<PostForm />}
                        />

                        <Route
                            path="posts/edit/:id"
                            element={<PostForm />}
                        />
                        
                        <Route
                            path="pages"
                            element={<PageList />}
                        />
                        <Route
                            path="users"
                            element={<UserList />}
                        />
                        <Route
                            path="categories"
                            element={<CategoryList />}
                        />
                        <Route path="products" element={<ProductList />} />
                        <Route path="products/create" element={<ProductForm />} />
                        <Route path="products/edit/:id" element={<ProductForm />} />
                        <Route
                            path="theme"
                            element={<ThemeSettings />}
                        />
                        <Route
                        path="theme/sliders"
                        element={<SliderList />}
                    />
                    <Route
                        path="theme/menus"
                        element={<MenuList />}
                    />
                    <Route
                    path="theme/menus/:id"
                    element={<MenuList />}
                />

                <Route path="orders" element={<OrderList />} />
 
                <Route
    path="menus/:id"
    element={<MenuBuilder />}
/>
                    </Route>

                </Route>

                {/* Default */}
                <Route
                    path="*"
                    element={<Login />}
                />

            </Routes>

        </BrowserRouter>

    );
}

export default App;