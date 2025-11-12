import FeatureCard from "@/components/FeatureCard";
import Image from "next/image";
import { FaRocket, FaShieldAlt, FaUsers } from 'react-icons/fa';

export default function Home() {
  const features = [
    { title: 'Fast Performance', description: 'Optimized for speed and efficiency', icon: <FaRocket /> },
    { title: 'Secure', description: 'Security best practices built-in', icon: <FaShieldAlt /> },
    { title: 'User Friendly', description: 'Intuitive and accessible design', icon: <FaUsers /> },
  ]
  return (
    <div className="text-center">
      <section className="my-12">
        <h1 className="text-5xl font-bold text-gray-800">Welcome to My Web App</h1>
        <p className="mt-4 text-gray-600 text-lg">A modern React + Next.js experience</p>
        <button className="mt-6 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition">
          Get Started
        </button>
      </section>
       <section className="my-12 grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {features.map((feature, idx) => (
          <FeatureCard 
            key={idx}
            title={feature.title}
            description={feature.description}
            icon={feature.icon}
          />
        ))}
      </section>
    </div>
  );
}
