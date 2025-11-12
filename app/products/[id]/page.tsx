"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    image: string;
}

const ProductDetails = () => {
    const { id } = useParams();
    const router = useRouter();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!id) return;
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then(res => res.json())
            .then((data) => {
                setProduct(data);
                setLoading(false);
            })
            .catch((err) => {
                setError('Failed to load products');
                setLoading(false);
            });
    }, [id]);

    if (loading) return <p className="text-center mt-10">Loading...</p>;
    if (error) return <p className="text-center mt-10 text-red-600">{error}</p>;
    if (!product) return null;

    return (
        <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-6">
            <img src={product.image} alt={product.title} className="w-64 h-64 object-contain mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{product.title}</h2>
            <p className="text-gray-700 mb-4">{product.description}</p>
            <p className="text-blue-600 font-bold text-xl mb-4">${product.price}</p>
            <button
                onClick={() => router.push("/products")}
                className="px-2 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
                Back to Products
            </button>
        </div>
    );
}

export default ProductDetails;