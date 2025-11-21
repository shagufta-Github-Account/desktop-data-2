import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Card from '@/components/Cards';

const Blog = () => {
  return (
    <div>
      <Navbar />
      <main className="bg-gradient-to-r from-teal-500 to-green-500 text-white p-8 min-h-screen">
        <h1 className="text-4xl font-bold text-center mb-8">Core Functions of HR</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card 
            title="Recruitment & Talent Acquisition" 
            description="Learn how to identify staffing needs, craft job descriptions, and hire the best talent." 
            image="/recruitment.jpg"
          />
          <Card 
            title="Onboarding & Orientation" 
            description="Discover strategies for introducing new employees to your organization's culture." 
            image="/onboarding.jpg"
          />
          <Card 
            title="Training & Development" 
            description="Explore workshops, seminars, and mentorship programs to enhance employee skills." 
            image="/training.jpg"
          />
          <Card 
            title="Performance Management" 
            description="Understand methods to evaluate and improve employee performance effectively." 
            image="/performance.jpg"
          />
          <Card 
            title="Compensation & Benefits" 
            description="Get insights into designing pay structures and managing employee benefits." 
            image="/compensation.jpg"
          />
          <Card 
            title="Compensation & Benefits" 
            description="Get insights into designing pay structures and managing employee benefits." 
            image="/compensation.jpg"
          />

          
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
