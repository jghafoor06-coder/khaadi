const fs = require('fs');
const path = require('path');

const generateProducts = () => {
    const products = [];

    const menCategories = ['shirts', 'tshirts', 'hoodies', 'jackets', 'pants', 'shorts'];
    const womenCategories = ['dresses', 'tops', 'jackets', 'pants', 'skirts'];

    const sizes = ['XS', 'S', 'M', 'L', 'XL'];
    const collections = ['Essentials', 'Spring/Summer', 'Autumn/Winter', 'Archive'];

    const menImages = [
        "https://images.unsplash.com/photo-1596755094514-f87e32f85e2c",
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7",
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea",
        "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80",
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
    ];

    const womenImages = [
        "https://images.unsplash.com/photo-1595777457583-95e059d581b8",
        "https://images.unsplash.com/photo-1590559899731-a382839ceef2",
        "https://images.unsplash.com/photo-1509631179647-0177331693ae",
        "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6",
        "https://images.unsplash.com/photo-1576566588028-4147f3842f27"
    ];

    let idCounter = 1;

    // Generate 20 Men's Products
    for (let i = 0; i < 20; i++) {
        const category = menCategories[i % menCategories.length];
        const imageBase = menImages[i % menImages.length];

        products.push({
            id: String(idCounter++),
            name: `Men's Tailored ${category.charAt(0).toUpperCase() + category.slice(1)}`,
            price: Math.floor(Math.random() * (900 - 80) + 80),
            category,
            gender: 'men',
            images: [
                `${imageBase}?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`,
                `${imageBase}?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80&flip=h` // Fake second image
            ],
            description: `Premium quality minimal ${category} designed with precision and elevated materials. Built for everyday luxury wear.`,
            sizes,
            isNew: Math.random() > 0.7,
            collection: collections[Math.floor(Math.random() * collections.length)]
        });
    }

    // Generate 20 Women's Products
    for (let i = 0; i < 20; i++) {
        const category = womenCategories[i % womenCategories.length];
        const imageBase = womenImages[i % womenImages.length];

        products.push({
            id: String(idCounter++),
            name: `Women's Fluid ${category.charAt(0).toUpperCase() + category.slice(1)}`,
            price: Math.floor(Math.random() * (900 - 120) + 120),
            category,
            gender: 'women',
            images: [
                `${imageBase}?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`,
                `${imageBase}?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80&flip=h`
            ],
            description: `Elegant and fluid ${category} featuring a relaxed silhouette and exceptional craftsmanship. Perfect for the modern wardrobe.`,
            sizes,
            isNew: Math.random() > 0.7,
            collection: collections[Math.floor(Math.random() * collections.length)]
        });
    }

    const outputDir = path.join(__dirname, 'src', 'data');
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    fs.writeFileSync(
        path.join(outputDir, 'products.json'),
        JSON.stringify(products, null, 2)
    );

    console.log('Successfully generated 40 products');
};

generateProducts();
