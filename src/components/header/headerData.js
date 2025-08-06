export const homeNavData = [
    ['index-trending.html', 'Trending', '01.jpg'],
    ['index-collection.html', 'My collection', '02.jpg'],
    ['index-special.html', 'Special', '03.jpg'],
    ['index-concept.html', 'Concept', '04.jpg'],
    ['index-smart.html', 'Smart design', '05.jpg']
]

export const shopNavData = [
    [
        'Shop Pages',
        [
            'shop-no-sidebar.html',
            'shop-left-sidebar.html',
            'shop-right-sidebar.html',
            'shop-fullwidth-no-space.html',
            'shop-fullwidth-no-sidebar.html',
            'shop-fullwidth-left-sidebar.html',
            'shop-fullwidth-right-sidebar.html'
        ]
    ],
    [
        'Product Pages',
        [
            'shop-product-basic.html',
            'shop-product-fullwidth.html',
            'shop-product-sticky-details.html',
            'shop-product-with-sidebar.html',
            'shop-product-extra-content.html',
            'shop-product-variation-image.html',
            'shop-product-bought-together.html'
        ]
    ],
    [
        'Other Pages',
        [
            'shop-product-with-background.html',
            'shop-cart.html',
            'shop-checkout.html',
            'shop-order-tracking.html',
            'shop-wishlist.html',
            'shop-customer-login.html',
            'shop-by-brand.html'
        ]
    ]
]

export const pagesNevData = [
    'about-us',
    'about-us-2',
    'contact-us',
    'faq',
    'coming-soon',
    '404',
    'my-account',
    'compare'
]

export const userLoginData = [
    { icon: 'ion-ios-search-strong', id: 'search-icon' },
    { icon: 'ion-android-person', link: 'login' },
    { icon: 'ion-android-favorite-outline', id: 'offcanvas-wishlist-icon', count: 2 },
    { icon: 'ion-ios-cart', id: 'offcanvas-cart-icon', count: 3 }
]

// menuData.js

export const menuData = [
    {
        title: "Elements",
        subMenu: [
            {
                heading: "Shop / Products",
                items: [
                    { label: "Sale Products", path: "/shop" },
                    { label: "Featured Products", path: "/shop" },
                    { label: "Top Rated Products", path: "/shop" },
                ],
            },
            // { image: "/assets/images/menu-image/menu-element.png" },
        ],
    },
    {
        title: "Shop",
        subMenu: [
            {
                heading: "Shop Pages",
                items: [
                    { label: "Basic", path: "/shop-product-basic" },
                    { label: "Fullwidth", path: "/shop-product-fullwidth" },
                    { label: "Sticky Details", path: "/shop-product-sticky-details" },
                    { label: "With Sidebar", path: "/shop-product-with-sidebar" },
                    { label: "Extra Content", path: "/shop-product-extra-content" },
                    { label: "Variation Image", path: "/shop-product-variation-image" },
                    { label: "Bought Together", path: "/shop-product-bought-together" },
                ],
            },
            {
                heading: "Other Pages",
                items: [
                    { label: "Shopping Cart", path: "/shopping-cart" },
                    { label: "Checkout", path: "/checkout" },
                    { label: "Order Tracking", path: "/order-tracking" },
                    { label: "Wishlist", path: "/wishlist" },
                    { label: "Customer Login", path: "/login" },
                    { label: "Shop by Brand", path: "/shop-by-brand" },
                ],
            },
            { image: "/assets/images/menu-image/megamenu-shop.png" },
        ],
    },
    {
        title: "Pages",
        subMenu: [
            { items: [{ label: "About Us", path: "/about-us" },
                { label: "Contact Us", path: "/contact-us" },
                { label: "F.A.Q", path: "/faq" },
                { label: "My Account", path: "/my-account" }
            ] },
            // { items: [{ label: "Contact Us", path: "/contact-us" }] },
            // { items: [{ label: "F.A.Q", path: "/faq" }] },
            // { items: [{ label: "My Account", path: "/my-account" }] },
        ],
    },
    {
        title: "Blog",
        subMenu: [
            {

                items: [
                    { label: "Standard Layout", path: "/blog-standard" },
                    { label: "Grid Layout", path: "/blog-grid" },
                    { label: "List Layout", path: "/blog-list" },
                    { label: "Masonry Layout", path: "/blog-masonry" },
                    { label: "1st Full Then Grid", path: "/blog-first-full-then-grid" },
                    { label: "Single Post", path: "/blog-single-post" },
                ],
            },
        ],
    },
];

export const mobileMenuData = [
    {
        label: "Home",
        icon: "ion-monitor",
        path: "/",
    },
    {
        label: "Shop",
        subMenu: [
            {
                label: "Shop Pages",
                subMenu: [
                    { label: "Shop No Sidebar", path: "/shop-no-sidebar" },
                    { label: "Shop Left Sidebar", path: "/shop-left-sidebar" },
                    { label: "Shop Right Sidebar", path: "/shop-right-sidebar" },
                    { label: "Shop Fullwidth No Space", path: "/shop-fullwidth-no-space" },
                    { label: "Shop Fullwidth No Sidebar", path: "/shop-fullwidth-no-sidebar" },
                    { label: "Shop Fullwidth Left Sidebar", path: "/shop-fullwidth-left-sidebar" },
                    { label: "Shop Fullwidth Right Sidebar", path: "/shop-fullwidth-right-sidebar" },
                ],
            },
            {
                label: "Product Details Pages",
                subMenu: [
                    { label: "Basic", path: "/shop-product-basic" },
                    { label: "Fullwidth", path: "/shop-product-fullwidth" },
                    { label: "Sticky Details", path: "/shop-product-sticky-details" },
                    { label: "With Sidebar", path: "/shop-product-with-sidebar" },
                    { label: "Extra Content", path: "/shop-product-extra-content" },
                    { label: "Variation Image", path: "/shop-product-variation-image" },
                    { label: "Bought Together", path: "/shop-product-bought-together" },
                ],
            },
            {
                label: "Other Shop Pages",
                subMenu: [
                    { label: "Product with background", path: "/shop-product-with-background" },
                    { label: "Shopping Cart", path: "/shopping-cart" },
                    { label: "Checkout", path: "/checkout" },
                    { label: "Order Tracking", path: "/shop-order-tracking" },
                    { label: "Wishlist", path: "/wishlist" },
                    { label: "Customer Login", path: "/login" },
                    { label: "Shop by Brand", path: "/shop-by-brand" },
                ],
            },
        ],
    },
    {
        label: "Elements",
        subMenu: [
            {
                label: "Shop / Products",
                subMenu: [
                    { label: "Product Sliders", path: "/element-product-sliders" },
                    { label: "Product Tabs", path: "/element-product-tabs" },
                    { label: "Product Widget", path: "/element-product-widget" },
                    { label: "Recent Products", path: "/element-recent-products" },
                ],
            },
            {
                label: "Product Listings",
                subMenu: [
                    { label: "Sale Products", path: "/element-sale-products" },
                    { label: "Featured Products", path: "/element-featured-products" },
                    { label: "Top Rated Products", path: "/element-top-rated-products" },
                    { label: "Best Selling Products", path: "/element-bestselling-products" },
                    { label: "Product Attributes", path: "/element-product-attributes" },
                ],
            },
            {
                label: "Theming",
                subMenu: [
                    { label: "Blog Posts", path: "/element-blog-posts" },
                    { label: "Mailchimp Form", path: "/element-mailchimp-form" },
                    { label: "Icon Box", path: "/element-icon-box" },
                    { label: "Team Member", path: "/element-team-member" },
                    { label: "Instagram", path: "/element-instagram" },
                ],
            },
        ],
    },
    {
        label: "Pages",
        subMenu: [
            { label: "About Us", path: "/about-us" },
            { label: "About Us 2", path: "/about-us-2" },
            { label: "Contact Us", path: "/contact-us" },
            { label: "FAQ", path: "/faq" },
            { label: "Coming Soon", path: "/coming-soon" },
            { label: "404", path: "/404" },
            { label: "My Account", path: "/my-account" },
            { label: "Compare", path: "/compare" },
        ],
    },
    {
        label: "Blog",
        subMenu: [
            {
                label: "Standard Layout",
                subMenu: [
                    { label: "Right Sidebar", path: "/blog-standard-right-sidebar" },
                    { label: "Left Sidebar", path: "/blog-standard-left-sidebar" },
                    { label: "Full Width", path: "/blog-standard-full-width" },
                ],
            },
            {
                label: "Grid Layout",
                subMenu: [
                    { label: "Right Sidebar", path: "/blog-grid-right-sidebar" },
                    { label: "Left Sidebar", path: "/blog-grid-left-sidebar" },
                    { label: "Full Width", path: "/blog-grid-full-width" },
                ],
            },
            {
                label: "List Layout",
                subMenu: [
                    { label: "Right Sidebar", path: "/blog-list-right-sidebar" },
                    { label: "Left Sidebar", path: "/blog-list-left-sidebar" },
                    { label: "Full Width", path: "/blog-list-full-width" },
                ],
            },
            {
                label: "Masonry Layout",
                subMenu: [
                    { label: "Right Sidebar", path: "/blog-masonry-right-sidebar" },
                    { label: "Left Sidebar", path: "/blog-masonry-left-sidebar" },
                    { label: "Full Width", path: "/blog-masonry-full-width" },
                ],
            },
            {
                label: "1st Full Then Grid",
                subMenu: [
                    { label: "Right Sidebar", path: "/blog-full-then-grid-right-sidebar" },
                    { label: "Left Sidebar", path: "/blog-full-then-grid-left-sidebar" },
                    { label: "Full Width", path: "/blog-full-then-grid-full-width" },
                ],
            },
            {
                label: "Single Post Layout",
                subMenu: [
                    { label: "Right Sidebar", path: "/blog-single-post-right-sidebar" },
                    { label: "Left Sidebar", path: "/blog-single-post-left-sidebar" },
                    { label: "Full Width", path: "/blog-single-post-full-width" },
                ],
            },
        ],
    },
];



