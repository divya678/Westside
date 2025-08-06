import { useEffect } from "react";

const useOverlayHandler = ({
  wishlistOpen,
  setWishlistOpen,
  cartOpen,
  setCartOpen,
  searchOpen,
  setSearchOpen,
  closeQuickView, // Pass your quick view close function if needed
}) => {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        if (searchOpen) setSearchOpen(false);
        if (cartOpen) setCartOpen(false);
        if (wishlistOpen) setWishlistOpen(false);

        // Add Quick View Close if necessary
        if (closeQuickView) {
          closeQuickView();
        }
      }
    };

    document.addEventListener("keyup", handleEsc);
    return () => {
      document.removeEventListener("keyup", handleEsc);
    };
  }, [wishlistOpen, cartOpen, searchOpen, closeQuickView, setWishlistOpen, setCartOpen, setSearchOpen]);
};

export default useOverlayHandler;
