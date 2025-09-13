import React, { lazy, Suspense } from 'react';
import Loader from './components/Loader';
import {Route, Routes} from 'react-router-dom';
import Layout from './components/Layout';
import { Toaster } from "react-hot-toast";


const Home=lazy(()=>import('./pages/Home'));
const About=lazy(()=>import('./pages/About'));
 const Contact=lazy(()=>import('./pages/Contact'));
// const CreateCategory=lazy(()=>import('./pages/CreateCategory'));
// const ViewCategory=lazy(()=>import('./pages/ViewCategory'));
const CreateProduct=lazy(()=>import('./pages/CreateProduct'));
const ViewProduct=lazy(()=>import('./pages/ViewProduct'));
const EditProduct=lazy(()=>import('./pages/EditProduct'));
const Login=lazy(()=>import('./pages/Login'));
const Register=lazy(()=>import('./pages/Register'));
const ProductDetail=lazy(()=>import('./pages/ProductDetail'));
// const CategoryDetail=lazy(()=>import('./pages/CategoryDetail'));

export default function App() {
  return (
    <Suspense fallback={<Loader/>}>
      <Routes>
        <Route path='/' element={<Layout/>}>
        <Route index element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        {/* <Route path='/create-category' element={<CreateCategory/>}/>
        <Route path='/view-category' element={<ViewCategory/>}/> */}
        {/* <Route path='/category/:id' element={<CategoryDetail/>}/> */}
        <Route path='/create-product' element={<CreateProduct/>}/>
        <Route path='/view-product' element={<ViewProduct/>}/>
        <Route path='/product-detail/:id' element={<ProductDetail/>}/>
        <Route path='/product/edit/:id' element={<EditProduct/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        </Route>
      </Routes>
       <Toaster />
    </Suspense>
  );
}
