
import { useEffect, useMemo, useState } from "react";
import "../css/Events.css";

const eventsData = [
  {
    id: 1,
    title: "Retail Partner Summit",
    category: "Corporate Events",
    date: "2027-02-15",
    location: "Dubai, UAE",
    description:
      "An opportunity to connect with our valued partners, exchange ideas and explore new business opportunities.",
    cover:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200",
    media: [
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200",
      },
      {
        type: "video",
        src: "/videos/events/partner-summit.mp4",
        poster:
          "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1200",
      },
    ],
  },
  {
    id: 2,
    title: "Technology & Innovation Expo",
    category: "Exhibitions",
    date: "2026-10-20",
    location: "Dubai, UAE",
    description:
      "Showcasing the latest technologies, innovative products and exciting developments from our brand partners.",
    cover:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200",
    media: [
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200",
      },
    ],
  },
  {
    id: 3,
    title: "Brand Experience Day",
    category: "Brand Activities",
    date: "2026-08-12",
    location: "Abu Dhabi, UAE",
    description:
      "A special brand experience featuring product demonstrations, customer engagement and interactive activities.",
    cover:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200",
    media: [
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200",
      },
      {
        type: "video",
        src: "/videos/events/brand-experience.mp4",
        poster:
          "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200",
      },
    ],
  },
  {
    id: 4,
    title: "Annual Corporate Gathering",
    category: "Corporate Events",
    date: "2026-05-18",
    location: "Dubai, UAE",
    description:
      "Celebrating teamwork, achievements and the people who contribute to our continued growth.",
    cover:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200",
    media: [
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1200",
      },
    ],
  },
  {
    id: 5,
    title: "Business Networking Meet",
    category: "Corporate Events",
    date: "2027-04-10",
    location: "Sharjah, UAE",
    description:
      "Bringing together business professionals and partners to strengthen relationships and build new opportunities.",
    cover:
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=1200",
    media: [
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=1200",
      },
    ],
  },
];

const filters = ["All Events", "Upcoming", "Completed", "Videos"];

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

export default function Events() {
  const [activeFilter, setActiveFilter] = useState("All Events");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [featuredIndex, setFeaturedIndex] = useState(0);

  // UAE local date
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dubai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  // Featured carousel
  const featuredEvents = eventsData.slice(0, 3);
  const featuredEvent = featuredEvents[featuredIndex];

  const showPreviousFeatured = () => {
    setFeaturedIndex((current) =>
      current === 0 ? featuredEvents.length - 1 : current - 1
    );
  };

  const showNextFeatured = () => {
    setFeaturedIndex((current) =>
      current === featuredEvents.length - 1 ? 0 : current + 1
    );
  };

  // Automatically change featured event every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setFeaturedIndex((current) =>
        current === featuredEvents.length - 1 ? 0 : current + 1
      );
    }, 2000);

    return () => clearInterval(interval);
  }, [featuredEvents.length]);

  // Event filters
  const filteredEvents = useMemo(() => {
    return eventsData.filter((event) => {
      const upcoming = event.date >= today;
      const hasVideo = event.media.some(
        (item) => item.type === "video"
      );

      if (activeFilter === "Upcoming") return upcoming;
      if (activeFilter === "Completed") return !upcoming;
      if (activeFilter === "Videos") return hasVideo;

      return true;
    });
  }, [activeFilter, today]);

  // =========================================
  // ALTERNATING LEFT-RIGHT SCROLL REVEAL
  // =========================================

  useEffect(() => {
    const revealElements = document.querySelectorAll(
      ".events-page .reveal-left, .events-page .reveal-right"
    );

    // Fallback for browsers without IntersectionObserver
    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => {
        element.classList.add("active");
      });

      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    revealElements.forEach((element) => {
      // Avoid observing an element already revealed
      if (!element.classList.contains("active")) {
        revealObserver.observe(element);
      }
    });

    return () => {
      revealObserver.disconnect();
    };
  }, [activeFilter, filteredEvents.length]);

  return (
    <main className="events-page">

      {/* =========================================
          FEATURED EVENTS CAROUSEL
      ========================================= */}

      <section className="events-featured">
        <img
          key={featuredEvent.id}
          src={featuredEvent.cover}
          alt={featuredEvent.title}
          className="events-featured__image"
        />

        <div className="events-featured__overlay"></div>

        <div
          className="events-container events-featured__content"
          key={featuredEvent.id}
        >
          <span className="events-eyebrow">
            TARGET ONE EXPERIENCES
          </span>

          <span className="events-featured__tag">
            FEATURED EVENT 0{featuredIndex + 1}
          </span>

          <h1>{featuredEvent.title}</h1>

          <p>{featuredEvent.description}</p>

          <div className="events-featured__meta">
            <span>📅 {formatDate(featuredEvent.date)}</span>
            <span>📍 {featuredEvent.location}</span>
          </div>

          <button
            type="button"
            className="events-btn"
            onClick={() => setSelectedEvent(featuredEvent)}
          >
            Explore Event <span>→</span>
          </button>
        </div>

        {/* CAROUSEL CONTROLS */}

        <div className="events-featured__controls">
          <button
            type="button"
            className="events-featured__arrow"
            onClick={showPreviousFeatured}
            aria-label="Previous featured event"
          >
            &#8592;
          </button>

          <div className="events-featured__dots">
            {featuredEvents.map((event, index) => (
              <button
                type="button"
                key={event.id}
                className={`events-featured__dot ${
                  featuredIndex === index ? "active" : ""
                }`}
                onClick={() => setFeaturedIndex(index)}
                aria-label={`Show featured event ${index + 1}`}
                aria-current={
                  featuredIndex === index ? "true" : undefined
                }
              />
            ))}
          </div>

          <button
            type="button"
            className="events-featured__arrow"
            onClick={showNextFeatured}
            aria-label="Next featured event"
          >
            &#8594;
          </button>
        </div>
      </section>

      {/* =========================================
          INTRODUCTION
      ========================================= */}

      <section className="events-intro reveal-left">
        <div className="events-container">
          <span className="events-eyebrow">
            OUR EXPERIENCES
          </span>

          <h2>
            Moments That Bring
            <span> Us Together.</span>
          </h2>

          <p>
            From industry exhibitions and brand activations to corporate
            gatherings and partner engagements, explore the events that bring
            our people, partners and brands together.
          </p>
        </div>
      </section>

      {/* =========================================
          EVENT GALLERY
      ========================================= */}

      <section className="events-gallery">
        <div className="events-container">

          {/* GALLERY HEADING */}

          <div className="events-gallery__heading reveal-right">
            <div>
              <span className="events-eyebrow">
                EVENT GALLERY
              </span>

              <h2>Explore Our Events</h2>

              <p>
                Discover our latest activities, highlights and memorable
                experiences.
              </p>
            </div>
          </div>

          {/* FILTERS */}

          <div className="events-filters">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter}
                className={`events-filter ${
                  activeFilter === filter ? "active" : ""
                }`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* EVENT CARDS */}

          <div className="events-grid">
            {filteredEvents.map((event, index) => {
              const upcoming = event.date >= today;

              const hasVideo = event.media.some(
                (item) => item.type === "video"
              );

              return (
                <article
                  className={`events-card ${
                    index % 2 === 0
                      ? "reveal-left"
                      : "reveal-right"
                  }`}
                  key={event.id}
                >
                  <div className="events-card__image-wrap">
                    <img
                      src={event.cover}
                      alt={event.title}
                      className="events-card__image"
                      loading="lazy"
                    />

                    <span
                      className={`events-card__status ${
                        upcoming ? "upcoming" : "completed"
                      }`}
                    >
                      {upcoming ? "Upcoming" : "Completed"}
                    </span>

                    {hasVideo && (
                      <span className="events-card__video">
                        ▶ Video Available
                      </span>
                    )}

                    <button
                      type="button"
                      className="events-card__view"
                      onClick={() => setSelectedEvent(event)}
                    >
                      View Event →
                    </button>
                  </div>

                  <div className="events-card__content">
                    <span className="events-card__category">
                      {event.category}
                    </span>

                    <h3>{event.title}</h3>

                    <p>{event.description}</p>

                    <div className="events-card__footer">
                      <span>
                        📅 {formatDate(event.date)}
                      </span>

                      <span>
                        📍 {event.location}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* EMPTY STATE */}

          {filteredEvents.length === 0 && (
            <div className="events-empty">
              <h3>No events found</h3>
              <p>Check back later for more updates.</p>
            </div>
          )}
        </div>
      </section>

      {/* =========================================
          EVENT DETAILS MODAL
      ========================================= */}

      {selectedEvent && (
        <div
          className="events-modal"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="events-modal__content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="events-modal__close"
              onClick={() => setSelectedEvent(null)}
              aria-label="Close event details"
            >
              ×
            </button>

            <div className="events-modal__header">
              <span className="events-eyebrow">
                {selectedEvent.category}
              </span>

              <h2>{selectedEvent.title}</h2>

              <p>
                📅 {formatDate(selectedEvent.date)}
                {"  "} · {"  "}
                📍 {selectedEvent.location}
              </p>

              <p className="events-modal__description">
                {selectedEvent.description}
              </p>
            </div>

            <div className="events-modal__gallery">
              {selectedEvent.media.map((item, index) => (
                <div
                  className="events-modal__media"
                  key={`${selectedEvent.id}-media-${index}`}
                >
                  {item.type === "video" ? (
                    <video
                      src={item.src}
                      poster={item.poster}
                      controls
                      preload="metadata"
                    />
                  ) : (
                    <img
                      src={item.src}
                      alt={`${selectedEvent.title} ${index + 1}`}
                      loading="lazy"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
