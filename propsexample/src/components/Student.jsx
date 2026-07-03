function Student({
  name,
  price,
  category,
  rating,
  discount,
  photo,
}) {
  return (
    <div className="relative w-72 bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition duration-300">

      <span className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs">
        {discount}
      </span>

      <img
        src={photo}
        alt={name}
        className="w-40 h-40 mx-auto mt-8 rounded-full border-4 border-blue-500 object-cover"
      />

      <div className="p-5 text-center">

        <h2 className="text-2xl font-bold">
          {name}
        </h2>

        <p className="text-3xl text-blue-600 font-bold mt-2">
          {price}
        </p>

        <p className="mt-2">
          <span className="font-bold">Category:</span> {category}
        </p>

        <p className="text-yellow-500 mt-2">
          ⭐ {rating}
        </p>

        <button className="mt-5 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
          Buy Now
        </button>

      </div>
    </div>
  );
}

export default Student;