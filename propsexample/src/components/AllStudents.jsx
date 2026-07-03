import Student from "./Student";

import oneplus from "../assets/oneplus.png";
import laptop from "../assets/asus.jpg";
import shoes from "../assets/nike.jpg";
import watch from "../assets/boat.jpg";
import headphone from "../assets/sony.jpg";
import bag from "../assets/safari.jpg";

function AllStudents() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-gray-100 py-10">

      <h1 className="text-5xl font-bold text-center mb-12">
        Flipkart Details
      </h1>

      <div className="flex flex-wrap justify-center gap-8">

        <Student
          name="OnePlus Nord C3 Lite"
          price="₹18,999"
          category="Mobiles"
          rating="4.5"
          discount="20% OFF"
          photo={oneplus}
        />

        <Student
          name="ASUS VivoBook 15"
          price="₹32,990"
          category="Laptop"
          rating="4.4"
          discount="15% OFF"
          photo={laptop}
        />

        <Student
          name="Nike Revolution 6"
          price="₹3,299"
          category="Shoes"
          rating="4.6"
          discount="30% OFF"
          photo={shoes}
        />

        <Student
          name="boAt Wave Style"
          price="₹1,299"
          category="Smart Watch"
          rating="4.3"
          discount="50% OFF"
          photo={watch}
        />

        <Student
          name="Sony WH-CH520"
          price="₹2,990"
          category="Headphones"
          rating="4.7"
          discount="35% OFF"
          photo={headphone}
        />

        <Student
          name="Safari Polycarbonate"
          price="₹2,599"
          category="Travel Bag"
          rating="4.2"
          discount="25% OFF"
          photo={bag}
        />

      </div>

    </div>
  );
}

export default AllStudents;