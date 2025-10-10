import './App.css';
import CustomerLogin from './components/customerlogin';
import Footer from './components/footer';
import Header from './components/header';
import DisplayPage from './components/displaypage';
import OverlayNavigation from './components/navigation';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/homePage';
import JSLoader from './mainJsloader';
import { useState } from 'react';
import HomeHeader from './components/header/homeHeader';
import ProductListing from './components/productListing';
import ProductDetails from './components/productdetails';
import ShoppingCart from './components/shoppingCart'
import Checkout from './components/checkout ';
import { Toaster } from 'react-hot-toast';
import MyAccount from './components/myAccount';
import { useSession } from "@supabase/auth-helpers-react"
import { Navigate } from 'react-router-dom';
import { useSessionContext } from '@supabase/auth-helpers-react';
import OrderConfirmation from './components/orderConfirmation';
import OrderHistory from './components/orderHistory';
import Wishlist from './components/wishlist';
import { HashLoader } from 'react-spinners';


function App() {

  const [scriptsLoaded, setScriptsLoaded] = useState(false);
  const route = window.location.pathname;
  // const session = useSession();s
  const { isLoading, session } = useSessionContext();


  const ProtectedRoute = ({ children }) => {
    const session = useSession();
    // Session undefined means loading
    if (isLoading) {
      return <div className='flex items-center justify-center my-[20%] mx-auto '><HashLoader color="#fce6ff" size={60}  /></div>; // Or your loader component
    }

    if (!session || !session.user) {
      return <Navigate to="/login" replace />;
    }

    return children;
  };


  return (
    <>
      <Toaster
        position={"top-right"}
        toastOptions={{
          // Default options
          style: {
            color: "white", // default text color
          },
          // Custom success toast options
          success: {
            style: {
              background: "#43a047", // success background color
              color: "white", // success text color
            },

            iconTheme: {
              primary: "#43a047", // icon color
              secondary: "#ffffff", // icon background color (example red)
            },
          },
          // Custom error toast options
          error: {
            style: {
              background: "#d32f2f", // error background color
              color: "white", // error text color
            },
            iconTheme: {
              primary: "#d32f2f", // icon color
              secondary: "#ffffff", // icon background color (example red)
            },
          },
        }}
      />

      <JSLoader setScriptsLoaded={setScriptsLoaded} />
      <Router>
        {route === '/' ? <Header /> : <HomeHeader />
        }
        <OverlayNavigation />
        <Routes>
          {/* Public */}
          <Route path="/" element={<DisplayPage />} />
          <Route path="/home" element={scriptsLoaded ? <HomePage /> : <HashLoader color="#f4cffd" />} />
          <Route path="/login" element={session?.user ? <Navigate to="/myaccount" /> : <CustomerLogin />} />
          <Route path="/register" element={session?.user ? <Navigate to="/myaccount" /> : <CustomerLogin />} />
          <Route path="/products" element={<ProductListing />} />
          <Route path="/product-details/:id" element={<ProductDetails />} />

          {/* Protected */}
          <Route
            path="/shopping-cart"
            element={
              <ProtectedRoute>
                <ShoppingCart />
              </ProtectedRoute>
            }
          />
          <Route
            path="/wishlist"
            element={
              <ProtectedRoute>
                <Wishlist />
              </ProtectedRoute>
            }
          />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/myaccount"
            element={
              <ProtectedRoute>
                <MyAccount />
              </ProtectedRoute>
            }
          />

          <Route
            path="/order-confirm/:id"
            element={
              <ProtectedRoute>
                <OrderConfirmation />
              </ProtectedRoute>
            }
          />
          <Route
            path="/order-history/:id"
            element={
              <ProtectedRoute>
                <OrderHistory />
              </ProtectedRoute>
            }
          />
        </Routes>


        <Footer />
        <a href="#" className="scroll-top" />
      </Router>
    </>


  );
}

export default App;
