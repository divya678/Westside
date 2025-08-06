import { create } from "zustand";
import { supabase } from "../supabaseClient"; // adjust path

const useWishlistStore = create((set) => ({
  wishlistData: [],
  loading: false,

  fetchWishlist: async () => {
    set({ loading: true });

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      set({ wishlistData: [], loading: false });
      return;
    }

    const { data, error } = await supabase
      .from("wishlist")
      .select("*")
      .eq("user_id", user.id);

    if (error) {
      console.error("Error fetching wishlist:", error);
      set({ loading: false });
    } else {
      set({ wishlistData: data || [], loading: false });
    }
  },


}));
export default useWishlistStore;
