import { useEffect, useMemo, useState } from "react";
import "./App.css";
import sampleData from "./sampleData";

const API = "http://localhost:8080";

function App() {
  const [page, setPage] = useState("home");
  const [backendDonations, setBackendDonations] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetch(`${API}/donations`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Backend request failed");
        }
        return response.json();
      })
      .then((data) => {
        setBackendDonations(Array.isArray(data) ? data : []);
      })
      .catch((error) => {
        console.log("Backend connection:", error);
        setBackendDonations([]);
      });
  }, []);

  const allDonations = useMemo(() => {
    return [...backendDonations, ...sampleData];
  }, [backendDonations]);

  const cities = [
    "All",
    ...new Set(allDonations.map((item) => item.location).filter(Boolean)),
  ];

  const categories = [
    "All",
    ...new Set(allDonations.map((item) => item.foodType).filter(Boolean)),
  ];

  const filteredDonations = allDonations.filter((donation) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      !searchText ||
      donation.foodName?.toLowerCase().includes(searchText) ||
      donation.foodType?.toLowerCase().includes(searchText) ||
      donation.location?.toLowerCase().includes(searchText) ||
      donation.donorName?.toLowerCase().includes(searchText);

    const matchesCity =
      selectedCity === "All" || donation.location === selectedCity;

    const matchesCategory =
      selectedCategory === "All" ||
      donation.foodType === selectedCategory;

    return matchesSearch && matchesCity && matchesCategory;
  });

  const displayedDonations = showAll
    ? filteredDonations
    : filteredDonations.slice(0, 6);

  const totalMeals = allDonations.reduce((total, donation) => {
    if (donation.unit === "Meals") {
      return total + Number(donation.quantity || 0);
    }

    return total;
  }, 0);

  const goHome = () => {
    setPage("home");

    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }, 50);
  };

  const scrollToDonations = () => {
    setPage("home");

    setTimeout(() => {
      document.getElementById("donations")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 100);
  };

  if (page === "login") {
    return (
      <div className="login-page">
        <div className="login-decoration login-decoration-one">🥕</div>
        <div className="login-decoration login-decoration-two">🍎</div>

        <div className="login-card">
          <button className="back-button" onClick={goHome}>
            ← Back to Home
          </button>

          <div className="login-logo">🍲</div>

          <h1>Welcome Back</h1>

          <p className="login-subtitle">
            Sign in to manage your food donations.
          </p>

          <label>Username</label>
          <input
            type="text"
            placeholder="Enter username"
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
          />

          <button
            className="login-button"
            onClick={goHome}
          >
            Login →
          </button>

          <p className="demo-login">
            Demo project login
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="website">

      {/* NAVIGATION */}

      <nav className="navbar">
        <div
          className="logo"
          onClick={goHome}
        >
          <span className="logo-icon">🍲</span>
          <span>Food</span>Share
        </div>

        <div className="nav-links">
          <button onClick={goHome}>
            Home
          </button>

          <button onClick={scrollToDonations}>
            Find Food
          </button>

          <button
            onClick={() =>
              document
                .getElementById("how-it-works")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            How It Works
          </button>

          <button
            onClick={() =>
              document
                .getElementById("about")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            About
          </button>

          <button
            className="nav-login"
            onClick={() => setPage("login")}
          >
            Login
          </button>
        </div>
      </nav>

      {/* HERO */}

      <section className="hero">

        <div className="hero-background-circle circle-one"></div>
        <div className="hero-background-circle circle-two"></div>

        <div className="floating-sticker sticker-a">🥕</div>
        <div className="floating-sticker sticker-b">🍅</div>
        <div className="floating-sticker sticker-c">🥦</div>
        <div className="floating-sticker sticker-d">❤️</div>
        <div className="floating-sticker sticker-e">🌱</div>

        <div className="hero-content">

          <div className="hero-badge">
            🌱 SMART FOOD WASTE REDUCTION
          </div>

          <h1>
            Good Food
            <br />
            Should Never
            <br />
            <span>Go to Waste.</span>
          </h1>

          <p>
            FoodShare connects surplus food from restaurants,
            homes, events and kitchens with communities and
            organizations that need it.
          </p>

          <div className="hero-actions">
            <button
              className="primary-button"
              onClick={scrollToDonations}
            >
              🍱 Find Available Food
            </button>

            <button
              className="outline-button"
              onClick={() => setPage("login")}
            >
              ❤️ Donate Food
            </button>
          </div>

          <div className="hero-mini-stats">
            <div>
              <strong>{allDonations.length}+</strong>
              <span>Listings</span>
            </div>

            <div>
              <strong>{totalMeals}+</strong>
              <span>Meals</span>
            </div>

            <div>
              <strong>{cities.length - 1}+</strong>
              <span>Cities</span>
            </div>
          </div>
        </div>

        <div className="hero-food-card">
          <div className="hero-food-image">
            🍛
          </div>

          <div className="hero-food-info">
            <span className="live-label">
              ● AVAILABLE NOW
            </span>

            <h3>Fresh Food</h3>

            <p>
              📍 Chennai
            </p>

            <div className="hero-card-bottom">
              <strong>30 Meals</strong>
              <span>Today</span>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}

      <section className="trust-bar">
        <p>DESIGNED TO CONNECT</p>

        <div>
          <span>🏠 Families</span>
          <span>🍽️ Restaurants</span>
          <span>🏢 Events</span>
          <span>🤝 NGOs</span>
          <span>🏫 Communities</span>
        </div>
      </section>

      {/* STATISTICS */}

      <section className="stats-section">

        <div className="stat-box">
          <span>🍱</span>
          <strong>{allDonations.length}+</strong>
          <p>Food Listings</p>
        </div>

        <div className="stat-box">
          <span>🥗</span>
          <strong>{totalMeals}+</strong>
          <p>Meals Available</p>
        </div>

        <div className="stat-box">
          <span>📍</span>
          <strong>{cities.length - 1}+</strong>
          <p>Cities Reached</p>
        </div>

        <div className="stat-box">
          <span>🌍</span>
          <strong>24/7</strong>
          <p>Digital Platform</p>
        </div>
      </section>

      {/* DONATIONS */}

      <section
        id="donations"
        className="donations-section"
      >

        <div className="section-heading">
          <div>
            <span className="eyebrow">
              FRESH FOOD NEAR YOU
            </span>

            <h2>
              Available Donations
            </h2>

            <p>
              Discover surplus food ready to be shared.
            </p>
          </div>

          <span className="big-emoji">
            🍲
          </span>
        </div>

        {/* SEARCH */}

        <div className="search-panel">

          <div className="main-search">
            🔍

            <input
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search food, donor, city..."
            />
          </div>

          <div className="filter-group">

            <select
              value={selectedCity}
              onChange={(event) =>
                setSelectedCity(event.target.value)
              }
            >
              {cities.map((city) => (
                <option key={city}>
                  {city}
                </option>
              ))}
            </select>

            <select
              value={selectedCategory}
              onChange={(event) =>
                setSelectedCategory(event.target.value)
              }
            >
              {categories.map((category) => (
                <option key={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="result-count">
          Showing {displayedDonations.length} of{" "}
          {filteredDonations.length} donations
        </div>

        {/* FOOD CARDS */}

        {displayedDonations.length === 0 ? (
          <div className="empty-state">
            <div>🍽️</div>
            <h3>No food found</h3>
            <p>
              Try another food name, donor or city.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setSelectedCity("All");
                setSelectedCategory("All");
              }}
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="food-grid">

            {displayedDonations.map((donation, index) => (

              <div
                className="food-card"
                key={`${donation.id}-${index}`}
              >

                <div
                  className={`food-card-image image-${index % 6}`}
                >
                  {index % 6 === 0 && "🍛"}
                  {index % 6 === 1 && "🍚"}
                  {index % 6 === 2 && "🥘"}
                  {index % 6 === 3 && "🥗"}
                  {index % 6 === 4 && "🍲"}
                  {index % 6 === 5 && "🍎"}

                  <span className="available-pill">
                    ● AVAILABLE
                  </span>

                  {donation.demo && (
                    <span className="demo-pill">
                      DEMO
                    </span>
                  )}
                </div>

                <div className="food-card-body">

                  <div className="food-category">
                    {donation.foodType}
                  </div>

                  <h3>
                    {donation.foodName}
                  </h3>

                  <div className="food-information">

                    <div>
                      📦
                      <span>
                        {donation.quantity}{" "}
                        {donation.unit}
                      </span>
                    </div>

                    <div>
                      📍
                      <span>
                        {donation.location}
                      </span>
                    </div>

                  </div>

                  <div className="donor-row">
                    <div className="avatar">
                      {donation.donorName
                        ?.charAt(0)
                        .toUpperCase()}
                    </div>

                    <div>
                      <small>
                        Donated by
                      </small>

                      <strong>
                        {donation.donorName}
                      </strong>
                    </div>
                  </div>

                  <div className="expiry-row">
                    ⏰ Available until{" "}
                    <strong>
                      {donation.expiryDate}
                    </strong>
                  </div>

                  <button
                    className="request-button"
                    onClick={() =>
                      alert(
                        "Request feature connected to the backend can be added next."
                      )
                    }
                  >
                    Request Food →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredDonations.length > 6 && (
          <div className="view-more">
            <button
              onClick={() => setShowAll(!showAll)}
            >
              {showAll
                ? "Show Less ↑"
                : "View All Donations ↓"}
            </button>
          </div>
        )}
      </section>

      {/* HOW IT WORKS */}

      <section
        id="how-it-works"
        className="how-section"
      >

        <div className="section-heading centered">
          <span className="eyebrow">
            SIMPLE PROCESS
          </span>

          <h2>
            How FoodShare Works
          </h2>

          <p>
            From surplus food to a meaningful meal
            in four simple steps.
          </p>
        </div>

        <div className="steps">

          <div className="step">
            <div className="step-number">
              01
            </div>

            <div className="step-icon">
              📋
            </div>

            <h3>
              List Food
            </h3>

            <p>
              Donors add information about surplus
              food, quantity, location and expiry.
            </p>
          </div>

          <div className="step">
            <div className="step-number">
              02
            </div>

            <div className="step-icon">
              🔍
            </div>

            <h3>
              Discover
            </h3>

            <p>
              Communities and organizations search
              for suitable food nearby.
            </p>
          </div>

          <div className="step">
            <div className="step-number">
              03
            </div>

            <div className="step-icon">
              🤝
            </div>

            <h3>
              Request
            </h3>

            <p>
              A requester submits a food donation
              request with the required quantity.
            </p>
          </div>

          <div className="step">
            <div className="step-number">
              04
            </div>

            <div className="step-icon">
              ❤️
            </div>

            <h3>
              Share
            </h3>

            <p>
              Approved food reaches people and
              communities instead of becoming waste.
            </p>
          </div>

        </div>
      </section>

      {/* IMPACT */}

      <section className="impact-section">

        <div className="impact-content">

          <span className="eyebrow">
            OUR PURPOSE
          </span>

          <h2>
            Every Meal Saved
            <br />
            Creates an Impact.
          </h2>

          <p>
            Food waste is not only about wasted food.
            It also represents wasted water, energy,
            money and human effort.
          </p>

          <p>
            FoodShare provides a digital bridge between
            surplus food and people who can benefit from it.
          </p>

          <button
            className="primary-button"
            onClick={scrollToDonations}
          >
            Explore Donations →
          </button>
        </div>

        <div className="impact-visual">

          <div className="impact-circle">
            🌍
          </div>

          <div className="impact-card card-top">
            🍱
            <strong>Meals Shared</strong>
            <span>{totalMeals}+</span>
          </div>

          <div className="impact-card card-bottom">
            🌱
            <strong>Waste Reduced</strong>
            <span>One meal at a time</span>
          </div>

        </div>
      </section>

      {/* ABOUT */}

      <section
        id="about"
        className="about-section"
      >

        <div className="section-heading centered">

          <span className="eyebrow">
            ABOUT FOODSHARE
          </span>

          <h2>
            Technology With a Purpose
          </h2>

          <p>
            A smart food waste reduction and donation
            management system designed to make sharing
            food easier.
          </p>

        </div>

        <div className="about-grid">

          <div className="about-card">
            <div>💻</div>

            <h3>
              Digital Platform
            </h3>

            <p>
              A web-based system that manages food
              donations, availability and requests.
            </p>
          </div>

          <div className="about-card">
            <div>🗄️</div>

            <h3>
              Centralized Data
            </h3>

            <p>
              Donation information is stored using
              a backend database for reliable management.
            </p>
          </div>

          <div className="about-card">
            <div>🔎</div>

            <h3>
              Smart Search
            </h3>

            <p>
              Users can find food using food name,
              category, donor or city.
            </p>
          </div>

          <div className="about-card">
            <div>📊</div>

            <h3>
              Better Tracking
            </h3>

            <p>
              Donation and request statuses can be
              tracked throughout the process.
            </p>
          </div>

        </div>
      </section>

      {/* RESOURCES */}

      <section className="resources-section">

        <div className="section-heading centered">

          <span className="eyebrow">
            LEARN MORE
          </span>

          <h2>
            Food Waste Resources
          </h2>

          <p>
            Useful public resources for learning more
            about food waste and food safety.
          </p>

        </div>

        <div className="resource-grid">

          <a
            href="https://www.unep.org/"
            target="_blank"
            rel="noreferrer"
            className="resource-card"
          >
            <span>🌍</span>
            <h3>
              United Nations Environment Programme
            </h3>
            <p>
              Learn about global environmental
              challenges and food waste.
            </p>
            <strong>
              Visit Resource →
            </strong>
          </a>

          <a
            href="https://www.fao.org/"
            target="_blank"
            rel="noreferrer"
            className="resource-card"
          >
            <span>🌾</span>
            <h3>
              Food and Agriculture Organization
            </h3>
            <p>
              Explore food systems, agriculture and
              food security information.
            </p>
            <strong>
              Visit Resource →
            </strong>
          </a>

          <a
            href="https://www.who.int/"
            target="_blank"
            rel="noreferrer"
            className="resource-card"
          >
            <span>🧑‍⚕️</span>
            <h3>
              World Health Organization
            </h3>
            <p>
              Explore public health and food safety
              information.
            </p>
            <strong>
              Visit Resource →
            </strong>
          </a>

        </div>
      </section>

      {/* FAQ */}

      <section className="faq-section">

        <div className="section-heading centered">

          <span className="eyebrow">
            QUESTIONS
          </span>

          <h2>
            Frequently Asked Questions
          </h2>

        </div>

        <div className="faq-list">

          <details>
            <summary>
              What is FoodShare?
            </summary>

            <p>
              FoodShare is a smart food donation platform
              designed to connect surplus food with people
              and organizations that need it.
            </p>
          </details>

          <details>
            <summary>
              Who can donate food?
            </summary>

            <p>
              Restaurants, caterers, households, event
              organizers, institutions and other eligible
              food providers can participate.
            </p>
          </details>

          <details>
            <summary>
              How can an organization request food?
            </summary>

            <p>
              A requester can find an available donation,
              review the quantity and submit a request.
            </p>
          </details>

          <details>
            <summary>
              Is the information on this page real?
            </summary>

            <p>
              Records marked DEMO are sample records used
              for demonstrating the project interface.
              Your actual backend records come from your
              Spring Boot and MySQL database.
            </p>
          </details>

        </div>
      </section>

      {/* CTA */}

      <section className="cta-section">

        <div className="cta-sticker">
          🍎
        </div>

        <span>
          READY TO MAKE A DIFFERENCE?
        </span>

        <h2>
          Turn Surplus Into
          <br />
          Someone's Next Meal.
        </h2>

        <p>
          Start exploring available donations today.
        </p>

        <button
          onClick={scrollToDonations}
        >
          Explore Food Donations →
        </button>

      </section>

      {/* FOOTER */}

      <footer className="footer">

        <div className="footer-main">

          <div className="footer-brand">

            <div className="footer-logo">
              🍲 Food<span>Share</span>
            </div>

            <p>
              Smart food waste reduction and donation
              management for a better tomorrow.
            </p>

            <div className="socials">
              🌱
              ❤️
              🤝
              🌍
            </div>

          </div>

          <div>
            <h3>
              Platform
            </h3>

            <button onClick={goHome}>
              Home
            </button>

            <button onClick={scrollToDonations}>
              Find Food
            </button>

            <button onClick={() => setPage("login")}>
              Login
            </button>
          </div>

          <div>
            <h3>
              Explore
            </h3>

            <button
              onClick={() =>
                document
                  .getElementById("how-it-works")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              How It Works
            </button>

            <button
              onClick={() =>
                document
                  .getElementById("about")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              About
            </button>

            <button
              onClick={() =>
                document
                  .getElementById("donations")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Donations
            </button>
          </div>

          <div>
            <h3>
              Resources
            </h3>

            <a
              href="https://www.unep.org/"
              target="_blank"
              rel="noreferrer"
            >
              UNEP
            </a>

            <a
              href="https://www.fao.org/"
              target="_blank"
              rel="noreferrer"
            >
              FAO
            </a>

            <a
              href="https://www.who.int/"
              target="_blank"
              rel="noreferrer"
            >
              WHO
            </a>
          </div>

        </div>

        <div className="footer-bottom">
          <span>
            © 2026 FoodShare
          </span>

          <span>
            Built for Smart Food Waste Reduction ❤️
          </span>
        </div>

      </footer>

    </div>
  );
}

export default App;