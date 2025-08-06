import { create } from "zustand";
import { supabase } from "../supabaseClient"; // adjust path

const useCartStore = create((set) => ({
  cartData: [],
  loading: false,

  fetchCart: async () => {
    set({ loading: true });

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      set({ cartData: [], loading: false });
      return;
    }

    const { data, error } = await supabase
      .from("Cart")
      .select("*")
      .eq("user_id", user.id);

    if (error) {
      console.error("Error fetching cart:", error);
      set({ loading: false });
    } else {
      set({ cartData: data || [], loading: false });
    }
  },

  totalQuantity: () => {
    const state = useCartStore.getState();
    return state.cartData.reduce((sum, item) => sum + item.quantity, 0);
  },

  totalAmount: () => {
    const state = useCartStore.getState();
    return state.cartData.reduce((sum, item) => sum + item.quantity * item.price, 0);
  },
}));
export default useCartStore;
