import { JSX } from "react";

interface FeatureCardProps {
    title: string;
    description: string;
    icon: JSX.Element
}

const FeatureCard = ({ title, description, icon }: FeatureCardProps) => {

    return (
        <div className="bg-white shadow-md rounded-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition-shadow">
            <div className="text-blue-600 text-4xl mb-4">{icon}</div>
            <h3 className="text-xl font-semibold mb-2">{title}</h3>
            <p className="text-gray-600">{description}</p>
        </div>
    )
}
export default FeatureCard;