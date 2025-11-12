"use client";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    image: string;
    category: string;
}

const ProductsPage = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(res => res.json())
            .then((data) => {
                setProducts(data);
                setLoading(false);
            })
            .catch((err) => {
                setError('Failed to load products');
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        let filtered = products;
        if (search) {
            filtered = filtered.filter(x => x.title.toLowerCase().includes(search.toLowerCase()));
        }
        if(categoryFilter!="all"){
            filtered=filtered.filter(x=>x.category===categoryFilter);
        }
        setFilteredProducts(filtered);
    }, [search, categoryFilter, products])
    const categories = ["all", ...Array.from(new Set(products.map((p) => p.category)))];

    if (loading) return <p className="text-center mt-10">Loading...</p>;
    if (error) return <p className="text-center mt-10 text-red-600">{error}</p>;

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-400">Products</h2>
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
                <input type="text" className="w-64 border p-2 rounded bg-white text-gray-600" placeholder="Search products" value={search} onChange={(e) => setSearch(e.target.value)} />
                <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="border p-2 rounded">
                    {categories.map((cat) => {
                        return <option key={cat} value={cat} className="text-gray-400">
                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </option>
                    })}
                </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
                {filteredProducts.map(product => (
                    <Link href={`/products/${product.id}`} key={product.id}>
                        <div key={product.id} className="bg-white shadow-md rounded-lg p-3 flex flex-col items-center hover:scale-105 transition-transform">
                            <img src={product.image} alt={product.title} className="w-32 h-32 object-contain mb-4" />
                            <h3 className="text-lg font-bold text-gray-700">{product.title}</h3>
                            <p className="text-blue-600 font-bold mt-2">${product.price}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default ProductsPage;