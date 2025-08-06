import { useEffect } from "react";
import { supabase } from "../../supabaseClient";
import toast from "react-hot-toast";
import useCartStore from "../../globalStore/wishlistStore";

const ProductCard = ({ data, viewType }) => {
  const options = ["Add to wishlist", "Compare", "Quick View"];

  const { wishlistData, fetchWishlist, loading } =
    useCartStore();

  useEffect(() => {
    fetchWishlist();
  }, []);

  console.log(wishlistData, "wish")

  const handleWishlist = async (productData) => {
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      toast.error("Please login to add items to wishlist.");
      return;
    }

    // Check if product already in cart
    const { data: wishlist, error: fetchError } = await supabase
      .from("wishlist")
      .select("*")
      .eq("user_id", user.id)
      .eq("product_id", productData.id)
      .maybeSingle();

    if (fetchError && fetchError.code !== "PGRST116") {
      console.error("Error checking wishlist:", fetchError);
      toast.error("Error adding to wishlist");
      return;
    }

    console.log(wishlist, "daaaaa")
    // Product not in cart → insert new
    const { data, error: insertError } = await supabase.from("wishlist").insert([
      {
        user_id: user.id,
        product_id: productData.id,
        product_name: productData?.name,
        image: productData?.images,
        price: productData?.price,
      },
    ]);

    if (insertError) {
      console.error("Error in wishlisting:", insertError);
      toast.error("Error in wishlisting");
    } else {
      toast.success("Wishlisted");
      fetchWishlist();
    }

  };
  const wishlistItem = wishlistData.some(item => item?.product_id == data?.id)

  return (
    <div className="col-12 col-lg-3 col-md-6 col-sm-6 mb-45">
      <div
        className={`single-product${viewType === "list" ? "--list" : ""}`}
      >
        <div className="single-product__image">
          <a className="image-wrap" href={`/product-details/${data?.id}`}>
            <img src={data?.images[0]} className="img-fluid" alt={data?.name} />
            <img src={data?.images[1]} className="img-fluid" alt={data?.name} />
          </a>

          {/* Badges */}
          <div className="single-product__floating-badges">
            {data?.badges.map((badge, i) => (
              <span key={i} className={badge.toLowerCase()}>
                {badge}
              </span>
            ))}
          </div>

          {/* Icons */}
          <div className="single-product__floating-icons">
            {options.map((tooltip, i) => (
              <span key={i} className={tooltip.toLowerCase().replace(/ /g, "")}>
                <a
                  // href="#"
                  data-tippy={tooltip}
                  data-tippy-inertia="true"
                  data-tippy-animation="shift-away"
                  data-tippy-delay={50}
                  data-tippy-arrow="true"
                  data-tippy-theme="sharpborder"
                  data-tippy-placement={
                    viewType === "list" ? "bottom" : "left"
                  }
                  onClick={() => tooltip == "Add to wishlist" && !wishlistItem && handleWishlist(data)}
                >
                  <i
                    className={
                      [
                        "ion-android-favorite",
                        "ion-ios-shuffle-strong",
                        "ion-ios-search-strong",
                      ][i]
                    }
                     style={i === 0 && wishlistItem ? { color: "red" } : {}}
                  />
                </a>
              </span>
            ))}
          </div>

          {/* Sizes & Colors (if applicable) */}
          {(data?.sizes?.length || data?.colors?.length) && (
            <div className="single-product__variations">
              {data?.sizes?.length > 0 && (
                <div className="size-container mb-5">
                  {data?.sizes.map((size, i) => (
                    <span key={i} className="size">
                      {size}
                    </span>
                  ))}
                </div>
              )}
              {data?.colors.length > 0 && (
                <div className="color-container">
                  {data?.colors.map((color, i) => (
                    <span key={i} className={color.toLowerCase()} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Product Content */}
        <div className="single-product__content">
          <div className="title">
            <h3>
              <a href="shop-product-basic.html">{data?.name}</a>
            </h3>
            {viewType !== "list" && <a href="#">Select options</a>}
          </div>
          <div className="price">
            {data?.discountedPrice && (
              <span className="main-price discounted">
                ${data?.discountedPrice}
              </span>
            )}
            <span className="discounted-price">${data?.price}</span>
          </div>
          {viewType === "list" && (
            <>
              <p className="short-desc">{data?.shortDesc}</p>
              <a href="#" className="lezada-button lezada-button--medium">
                ADD TO CART
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
