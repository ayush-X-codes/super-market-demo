import React from 'react'
import "./WhyChooseUs.css"
import { Leaf, BadgeDollarSign, Truck, Users, CheckCircle } from 'lucide-react'

const features = [
    {
        id: 1,
        title: "Fresh & Quality Products",
        description: "Every product is hand-picked and quality-checked before it reaches your home.",
        icon: <Leaf size={22} />,
        stat: "100% Fresh",
        statLabel: "Quality guaranteed",
        accent: "#16a34a",
        iconBg: "#f0fdf4",
        iconBorder: "#bbf7d0",
    },
    {
        id: 2,
        title: "Affordable Prices",
        description: "Best prices on daily essentials — we match or beat local market rates, always.",
        icon: <BadgeDollarSign size={22} />,
        stat: "20–30% Off",
        statLabel: "vs market price",
        accent: "#d97706",
        iconBg: "#fffbeb",
        iconBorder: "#fde68a",
    },
    {
        id: 3,
        title: "Fast Home Delivery",
        description: "Same-day delivery across Dehradun. Order by 6 PM, get it at your door.",
        icon: <Truck size={22} />,
        stat: "Same Day",
        statLabel: "Delivery in Dehradun",
        accent: "#0891b2",
        iconBg: "#ecfeff",
        iconBorder: "#a5f3fc",
    },
    {
        id: 4,
        title: "Trusted by 500+ Families",
        description: "Serving Dehradun with pride since 2010 — your neighbourhood supermarket.",
        icon: <Users size={22} />,
        stat: "500+ Families",
        statLabel: "Since 2010",
        accent: "#7c3aed",
        iconBg: "#f5f3ff",
        iconBorder: "#ddd6fe",
    },
]

const WhyChooseUs = () => {
    return (
        <section id="why-choose-us" className="why" aria-labelledby="why-heading">
            <div className="why-wrapper">

                {}
                <div className="section-header">
                    <div className="section-pill">
                        <CheckCircle size={12} aria-hidden="true" />
                        Why Choose Us
                    </div>
                    <h2 id="why-heading">Why Dehradun Trusts<br />Srishti Super Market</h2>
                    <p>More than a supermarket — we're your neighbourhood partner for fresh, affordable everyday essentials.</p>
                </div>

                {}
                <div className="why-grid" role="list" aria-label="Our key features">
                    {features.map((feature) => (
                        <div
                            key={feature.id}
                            className="why-card"
                            role="listitem"
                            style={{
                                "--accent":      feature.accent,
                                "--icon-bg":     feature.iconBg,
                                "--icon-border": feature.iconBorder,
                            }}
                        >
                            {}
                            <div className="why-icon" aria-hidden="true">
                                {feature.icon}
                            </div>

                            {}
                            <div className="why-card-body">
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </div>

                            {}
                            <div className="why-stat" aria-label={`${feature.stat} — ${feature.statLabel}`}>
                                <span className="why-stat-number">{feature.stat}</span>
                                <span className="why-stat-label">{feature.statLabel}</span>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default WhyChooseUs
