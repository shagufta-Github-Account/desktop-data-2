import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <div className="bg-gradient-to-r from-gray-100 via-blue-50 to-gray-100 min-h-screen">
        <Navbar />
        <header className="bg-blue-500 text-white py-6">
          <h1 className="text-4xl font-bold text-center">Ishtiaq Khan's HR Insights</h1>
        </header>
        <main className="container mx-auto py-16 px-4">
          <h1 className="text-5xl font-bold text-center mb-8 text-gray-800">
            Welcome to HR Insights
          </h1>
          <p className="text-center text-lg mb-12 text-gray-600">
            Explore the core functions of Human Resources and how they drive organizational success.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white shadow-lg rounded-lg overflow-hidden">
              <img
                src="/recruitment.jpg"
                alt="Recruitment"
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-2 text-gray-800">
                  Recruitment and Talent Acquisition
                </h2>
                <p className="text-gray-600">
                  Discover how HR identifies talent, crafts job descriptions, and selects the best candidates.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white shadow-lg rounded-lg overflow-hidden">
              <img
                src="/onboarding.jpg"
                alt="Onboarding"
                className="w-full h-64 object-cover"
              /> <div className="p-6">
              <h2 className="text-xl font-semibold mb-2 text-gray-800">Onboarding and Orientation</h2>
              <p className="text-gray-600">
                Learn how HR ensures new employees smoothly integrate into the organization.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white shadow-lg rounded-lg overflow-hidden">
            <img
              src="/training.jpg"
              alt="Training and Development"
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-2 text-gray-800">Training and Development</h2>
              <p className="text-gray-600">
                Explore programs designed to enhance skills and foster career growth.
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white shadow-lg rounded-lg overflow-hidden">
            <img
              src="/performance.jpg"
              alt="Performance Management"
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-2 text-gray-800">Performance Management</h2>
              <p className="text-gray-600">
                Learn how HR evaluates performance and provides constructive feedback.
              </p>
            </div>
          </div>

          {/* Card 5 */}
          <div className="bg-white shadow-lg rounded-lg overflow-hidden">
            <img
              src="/performance.jpg"
              alt="Performance Management"
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-2 text-gray-800">Performance Management</h2>
              <p className="text-gray-600">
                Learn how HR evaluates performance and provides constructive feedback.
              </p>
            </div>
          </div>


          {/* Card 6 */}
          <div className="bg-white shadow-lg rounded-lg overflow-hidden">
            <img
              src="/compensation.jpg"
              alt="Compensation and Benefits"
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-2 text-gray-800">Compensation and Benefits</h2>
              <p className="text-gray-600">
                Understand how HR designs pay structures and manages benefits for employees.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <h2 className="text-2xl font-bold text-gray-800">Created by Ishtiaq Khan</h2>
        </div>
      </main>
      <Footer />
    </div>
  </>
);
}


