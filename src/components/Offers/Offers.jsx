import React from 'react'
import "./Offers.css"
import { Tag, Clock, Zap, ShoppingBag, ArrowRight } from 'lucide-react'

const offers = [
    {
        id: 1,
        discount: "25%",
        title: "Fresh Groceries",
        description: "Premium staples, dals, rice & cooking essentials at the best prices.",
        tag: "Best Seller",
        tagColor: "green",
        expires: "Ends Sunday",
    },
    {
        id: 2,
        discount: "30%",
        title: "Dairy Products",
        description: "Fresh milk, paneer, curd & cheese — mega savings on daily dairy needs.",
        tag: "Hot Deal",
        tagColor: "orange",
        expires: "2 days left",
        featured: true,      
    },
    {
        id: 3,
        discount: "20%",
        title: "Snacks & Beverages",
        description: "Your favorite chips, biscuits, juices & cold drinks now on sale.",
        tag: "Limited Stock",
        tagColor: "red",
        expires: "Hurry up!",
    },
];

const Offers = () => {
    return (
        <section className="offers" id="offers" aria-labelledby="offers-heading">
            <div className="offers-wrapper">

                {/* Header */}
                <div className="section-header">
                    <div className="section-pill">
                        <Zap size={12} aria-hidden="true" />
                        Limited Time Offers
                    </div>
                    <h2 id="offers-heading">Up to 30% Off on Daily Essentials</h2>
                    <p>Exclusive deals for Dehradun customers — grab them before they're gone!</p>
                </div>

                {/* Cards */}
                <div className="offers-grid" role="list" aria-label="Current offers">
                    {offers.map((offer) => (
                        <div
                            key={offer.id}
                            className={`offer-card${offer.featured ? " offer-card--featured" : ""}`}
                            role="listitem"
                        >
                            {/* Featured ribbon */}
                            {offer.featured && (
                                <div className="featured-ribbon" aria-label="Featured deal">
                                    ⭐ Featured
                                </div>
                            )}

                            {/* Top row: category tag + discount badge */}
                            <div className="offer-card-top">
                                <span className={`offer-tag offer-tag--${offer.tagColor}`}>
                                    <Tag size={11} aria-hidden="true" />
                                    {offer.tag}
                                </span>
                                <div className="discount-badge" aria-label={`${offer.discount} off`}>
                                    <span className="discount-number">{offer.discount}</span>
                                    <span className="discount-off">OFF</span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="offer-content">
                                <h3>{offer.title}</h3>
                                <p>{offer.description}</p>
                            </div>

                            {/* Urgency row */}
                            <div className="offer-urgency" aria-label={`Offer expires: ${offer.expires}`}>
                                <Clock size={13} aria-hidden="true" />
                                <span>{offer.expires}</span>
                            </div>

                            {/* CTA */}
                            <a
                                href={`#offers#${offer.id}`}
                                className="grab-btn"
                                aria-label={`Grab ${offer.discount} off deal on ${offer.title}`}
                            >
                                <ShoppingBag size={15} aria-hidden="true" />
                                Grab Deal
                                <ArrowRight size={14} className="btn-arrow" aria-hidden="true" />
                            </a>
                        </div>
                    ))}
                </div>

                {/* View All */}
                <div className="view-all">
                    <a href="#offers" className="view-btn" aria-label="View all current offers">
                        View All Offers
                        <ArrowRight size={15} aria-hidden="true" />
                    </a>
                </div>

            </div>
        </section>
    )
}

export default Offers