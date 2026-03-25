import owner1 from "../../assets/aman.png";
import owner2 from "../../assets/chacha.png";

export function Owner() {
  return (
    <section id="owner" className="bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-6">

        {/* Title */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-800">Meet the Owners</h2>
          <p className="text-gray-500 mt-3">
            The passion and experience behind our studio
          </p>
        </div>

        {/* Owners Grid */}
        <div className="grid md:grid-cols-2 gap-12">

          {/* Owner 1 */}
          <div className="bg-white shadow-lg rounded-2xl p-8 text-center">
            <img
              src={owner2}
              alt="Owner 1"
              className="w-40 h-40 mx-auto rounded-full object-cover mb-6 shadow-md"
            />

            <h3 className="text-xl font-semibold text-gray-800">
              Mr. Dinesh Verma
            </h3>

            <p className="text-gray-500 mb-4">Founder</p>
            <p className="text-gray-500 mb-4">9793881864</p>
            

            <a
              href="https://wa.me/919793881864"
              className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600"
            >
              WhatsApp
            </a>
          </div>

          {/* Owner 2 */}
          <div className="bg-white shadow-lg rounded-2xl p-8 text-center">
            <img
              src={owner1}
              alt="Owner 2"
              className="w-40 h-40 mx-auto rounded-full object-cover mb-6 shadow-md"
            />

            <h3 className="text-xl font-semibold text-gray-800">
              Mr. Aman Verma
            </h3>

            <p className="text-gray-500 mb-4">Co-Founder</p>
            <p className="text-gray-500 mb-4">7052806266</p>

           

            <a
              href="https://wa.me/917052806266"
              className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600"
            >
              WhatsApp
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}