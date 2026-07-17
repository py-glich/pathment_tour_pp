import React, { useState } from 'react';
import './App.css';

// Import Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DestinationCard from './components/DestinationCard';
import PackageCard from './components/PackageCard';
import ServiceCard from './components/ServiceCard';
import TestimonialCard from './components/TestimonialCard';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';

// Import Data
import {
  destinationsData,
  packagesData,
  servicesData,
  testimonialsData,
} from './data/travelData';

function App() {
  // State for search and category filters (Props Drilling target)
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    price: '',
  });

  // State for bookings (mock cart)
  const [bookings, setBookings] = useState([]);
  
  // State for Booking Modal trigger
  const [selectedPackage, setSelectedPackage] = useState(null);

  // Handle filter changes from Hero component
  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handler when "Explore More" is clicked on a Destination Card
  // It drills the destination title into the search filter
  const handleExploreClick = (destination) => {
    setFilters((prev) => ({
      ...prev,
      search: destination.title,
    }));
    // Scroll to hero/search section
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open booking modal
  const handleBookClick = (pkg) => {
    setSelectedPackage(pkg);
  };

  // Close booking modal
  const handleCloseModal = () => {
    setSelectedPackage(null);
  };

  // Confirm booking callback from BookingModal
  const handleConfirmBooking = (bookingDetails) => {
    setBookings((prev) => [...prev, bookingDetails]);
    console.log('New Booking Confirmed:', bookingDetails);
  };

  // Filtered destinations based on search terms, category and budget
  const filteredDestinations = destinationsData.filter((dest) => {
    const matchesSearch = dest.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                          dest.location.toLowerCase().includes(filters.search.toLowerCase());
    const matchesCategory = filters.category === '' || dest.category === filters.category;
    const matchesPrice = filters.price === '' || dest.price <= parseInt(filters.price);
    
    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="App">
      {/* Navbar receives cart count */}
      <Navbar cartCount={bookings.length} />

      {/* Hero handles searching and filters */}
      <Hero filters={filters} onFilterChange={handleFilterChange} />

      {/* Destinations Section */}
      <section className="section" id="destinations">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Trending Destinations</h2>
            <p className="section-subtitle">
              Explore our most popular getaways, handpicked for their unique experiences, beauty, and value.
            </p>
          </div>

          {filteredDestinations.length > 0 ? (
            <div className="destination-grid">
              {filteredDestinations.map((dest) => (
                <DestinationCard
                  key={dest.id}
                  destination={dest}
                  onExploreClick={handleExploreClick}
                />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '3rem 1.5rem', border: '2px dashed var(--border)', borderRadius: 'var(--border-radius-md)' }}>
              <h3>No destinations found</h3>
              <p style={{ color: 'var(--gray)', marginTop: '0.5rem' }}>
                Try adjusting your search terms or filters to find what you're looking for.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Packages Section */}
      <section className="section section-bg" id="packages">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">All-Inclusive Tour Packages</h2>
            <p className="section-subtitle">
              Browse our complete vacation packages designed to give you the ultimate hassle-free experience.
            </p>
          </div>

          <div className="packages-grid">
            {packagesData.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                onBookClick={handleBookClick}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section" id="services">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Premium Services</h2>
            <p className="section-subtitle">
              We handle all the details so you can focus on making lifetime memories. Here's what we offer.
            </p>
          </div>

          <div className="services-grid">
            {servicesData.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section section-bg" id="testimonials">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">What Our Guests Say</h2>
            <p className="section-subtitle">
              Don't just take our word for it. Read the real stories and feedback from our happy globetrotters.
            </p>
          </div>

          <div className="testimonials-grid">
            {testimonialsData.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Booking Modal */}
      {selectedPackage && (
        <BookingModal
          pkg={selectedPackage}
          onClose={handleCloseModal}
          onConfirmBooking={handleConfirmBooking}
        />
      )}
    </div>
  );
}

export default App;
