import { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";
import toast from "react-hot-toast";
import DialogBox from "../common/dialogBox";

const WishlistCard = ({ data }) => {
    const [selectVariant, setSelectVariant] = useState(false);

    const handleMovetoCart = async (prod) => {
        setSelectVariant(true);
        const { data: productData, error } = await supabase
            .from("Products")
            .select("*")
            .eq("id", prod)
            .single();
        console.log(productData, "product")
    }


    const handleAddToCart = async (productData) => {
        const {
            data: { user },
            error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
            toast.error("Please login to add items to cart.");
            return;
        }

        // Check if product already in cart
        const { data: existingCart, error: fetchError } = await supabase
            .from("Cart")
            .select("*")
            .eq("user_id", user.id)
            .eq("product_id", productData?.product_id)
            .maybeSingle();

        if (fetchError && fetchError.code !== "PGRST116") {
            console.error("Error checking cart:", fetchError);
            toast.error("Error adding to cart");
            return;
        }

        if (existingCart) {
            // Product exists → update quantity
            const { error: updateError } = await supabase
                .from("Cart")
                .update({
                    quantity: existingCart.quantity + 1,
                    total: existingCart?.total + (1 * productData?.price)
                })
                .eq("id", existingCart.id);

            if (updateError) {
                toast.error("Failed to update cart");
            } else {
                toast.success("Cart updated");
            }
        } else {
            // Product not in cart → insert new
            const { data, error: insertError } = await supabase.from("Cart").insert([
                {
                    user_id: user.id,
                    product_id: productData?.product_id,
                    product_name: productData?.product_name,
                    image: productData?.image,
                    variation: productData?.variation || "",
                    price: productData?.price,
                    quantity: 1,
                    total: 1 * productData?.price
                },
            ]);

            if (insertError) {
                console.error("Error adding to cart:", insertError);
                toast.error("Error adding to cart");
            } else {
                toast.success("Added to cart");
            }
        }
    };

    return (
        <div className="col-12 col-lg-3 col-md-6 col-sm-6 mb-45 min-h-screen flex items-center justify-center bg-gray-100">
            <div
                className={`single-product$`}
            >
                <div className="single-product__image">
                    <a className="image-wrap" href={`/product-details/${data?.product_id}`}>
                        <img src={data?.image[0]} className="img-fluid" alt={data?.product_name} />
                        <img src={data?.image[1]} className="img-fluid" alt={data?.product_name} />
                    </a>

                    {/* Badges */}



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
                            <a href="shop-product-basic.html">{data?.product_name}</a>
                        </h3>

                    </div>
                    <div className="price">
                        {data?.discountedPrice && (
                            <span className="main-price discounted">
                                ${data?.discountedPrice}
                            </span>
                        )}
                        <span className="discounted-price">${data?.price}</span>
                    </div>

                    <>
                        <p className="short-desc">{data?.shortDesc}</p>
                        <button className="lezada-button lezada-button--medium" onClick={() => handleMovetoCart(data?.product_id)}>
                            MOVE TO CART
                        </button>
                    </>
                    <DialogBox
                        open={selectVariant}
                        onClose={() => setSelectVariant(false)}
                        title={`Move "${data?.product_name}" to cart?`}
                        description={`Are you sure you want to move this item to your cart?`}
                        confirmText="Move to Cart"
                        cancelText="Cancel"
                        onConfirm={() => {
                            handleAddToCart(data);
                            setSelectVariant(false);
                        }}
                    >
                    <div></div>
                    </DialogBox>

                </div>
            </div>
        </div>
    );
};

export default WishlistCard;
