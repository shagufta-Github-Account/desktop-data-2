interface CardProps {
  title: string;
  description: string;
  image: string;
}

const Card = ({ title, description, image }: CardProps) => {
  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden">
      <img src={image} alt={title} className="w-full h-40 object-cover" />
      <div className="p-6">
        <h2 className="text-xl font-semibold text-teal-600">{title}</h2>
        <p className="text-gray-700 mt-2">{description}</p>
        <button className="mt-4 bg-teal-500 text-white py-2 px-4 rounded hover:bg-teal-600">
          More
        </button>
      </div>
    </div>
  );
};

export default Card;


