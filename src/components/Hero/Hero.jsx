import React from 'react'
import { Star, House, Truck, Clock, ShoppingCart, Phone } from 'lucide-react';
import "./Hero.css"

const Hero = () => {
    return (
        <section id='home' className='hero'>
            <div className='hero-wrapper'>

                <div className='hero-content'>

                    {/* Pill */}
                    <div className="hero-pill">
                        <span className="hero-pill-dot" aria-hidden="true" />
                        Serving Dehradun Since 2010
                    </div>

                    <h1>
                        Your Trusted <span className="h1-highlight">Supermarket</span><br />
                        in Dehradun
                    </h1>

                    <p className='hero-sub'>
                        Fresh groceries, daily essentials & speedy home delivery —
                        all under one roof.
                    </p>

                    {/* Rating */}
                    <div className='rating' aria-label="4.1 star rating from 500+ customers">
                        <div className="rating-stars" aria-hidden="true">
                            {[1,2,3,4].map(i => (
                                <Star key={i} size={16} fill="#facc15" stroke="#facc15" />
                            ))}
                            <Star size={16} fill="#e5e7eb" stroke="#d1d5db" />
                        </div>
                        <span><strong>4.0</strong> from <strong>329+</strong> happy customers</span>
                    </div>

                    {/* Badges */}
                    <div className="badges" role="list" aria-label="Service highlights">
                        <div className="badge" role="listitem">
                            <span className="badge-icon" aria-hidden="true"><House size={15} /></span>
                            In-store Shopping
                        </div>
                        <div className="badge" role="listitem">
                            <span className="badge-icon" aria-hidden="true"><Truck size={15} /></span>
                            Home Delivery
                        </div>
                        <div className="badge badge--green" role="listitem">
                            <span className="badge-icon" aria-hidden="true"><Clock size={15} /></span>
                            Open till 9 PM
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="hero-buttons">
                        <a href="#shop" className="btn-green" aria-label="Shop Now at Super Store">
                            <ShoppingCart size={17} aria-hidden="true" />
                            Shop Now
                        </a>
                        <a href="tel:09897491520" className="btn-orange" aria-label="Call us at 09897491520">
                            <Phone size={17} aria-hidden="true" />
                            Call Now
                        </a>
                    </div>
                </div>

                {/* Image */}
                <div className="hero-image" aria-hidden="true">
                    <div className="hero-image-inner">
                        <img
                            src="/hero-groceries.png"
                            alt="Fresh groceries at Super Store"
                            loading="eager"
                        />
                    </div>
                    <div className="float-badge float-badge--tl">
                        🥦 Fresh Daily
                    </div>
                    <div className="float-badge float-badge--br">
                        🚚 Fast Delivery
                    </div>
                </div>

            </div>
        </section>
    )
}

export default Hero