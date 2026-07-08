"use client"

import React from "react"
import { motion } from "motion/react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import Link from "next/link"

const plans = [
    {
        id: "plan-a",
        label: "PLAN A",
        name: "Growth Plan",
        price: "18,000",
        badge: null,
        badgeColor: null,
        borderColor: "rgba(234, 139, 6, 0.25)",
        glowColor: "rgba(234, 139, 6, 0.06)",
        features: [
            "8 reels per month — shot & edited",
            "High-quality editing with captions & transitions",
            "Hashtag research & content strategy",
            "Instagram & YouTube Shorts posting",
            "Basic performance tracking & monthly report",
            "Dedicated account manager",
        ],
        cta: "Get Growth Plan",
        ctaStyle: "outline",
    },
    {
        id: "plan-b",
        label: "PLAN B",
        name: "PR & Branding",
        price: "40,000",
        badge: "MOST POPULAR",
        badgeColor: "#22c55e",
        borderColor: "rgba(34, 197, 94, 0.4)",
        glowColor: "rgba(34, 197, 94, 0.08)",
        features: [
            "16 reels per month — shot & edited",
            "Complete social media management",
            "Branding-focused content strategy",
            "Organic marketing & audience growth",
            "Post boosting & profile optimization",
            "Audience engagement & growth management",
            "Bi-weekly performance reports",
            "Priority support & dedicated strategist",
        ],
        cta: "Get PR & Branding",
        ctaStyle: "solid-orange",
    },
    {
        id: "plan-c",
        label: "PLAN C",
        name: "Business Growth",
        price: "70,000",
        badge: "BEST VALUE",
        badgeColor: "#f97316",
        borderColor: "rgba(249, 115, 22, 0.4)",
        glowColor: "rgba(249, 115, 22, 0.08)",
        features: [
            "20 reels per month — shot & edited",
            "Everything in PR & Branding",
            "Free lead generation — ₹2L ad budget",
            "Drone shoot (1 per month)",
            "Full paid ads management",
            "Landing page & conversion optimization",
            "Weekly strategy calls",
            "Dedicated creative director",
        ],
        cta: "Get Business Growth",
        ctaStyle: "solid-orange",
    },
]

export default function PricingClient() {
    return (
        <div className="min-h-screen bg-[#0a0a0a]">
            {/* Navbar */}
            <Navbar />

            {/* Background ambient glow */}
            <div className="pricing-ambient-glow" />

            {/* Hero Section */}
            <section className="pricing-hero">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="pricing-hero-inner"
                >
                    <span className="pricing-section-label">
                        FIXED MONTHLY PLANS
                    </span>
                    <h1 className="pricing-hero-heading">
                        Ready-Made{" "}
                        <span className="pricing-hero-heading--accent">
                            Packages
                        </span>
                    </h1>
                    <p className="pricing-hero-sub">
                        Comprehensive plans for every stage of your brand.
                        Transparent pricing, no hidden fees.
                    </p>
                </motion.div>
            </section>

            {/* Pricing Cards Grid */}
            <section className="pricing-cards-section">
                <div className="pricing-cards-grid">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.15,
                            }}
                            viewport={{ once: true }}
                            className="pricing-card-wrapper"
                        >
                            {/* Badge */}
                            {plan.badge && (
                                <div
                                    className="pricing-badge"
                                    style={{
                                        backgroundColor: plan.badgeColor,
                                    }}
                                >
                                    {plan.badge}
                                </div>
                            )}

                            <div
                                className="pricing-card"
                                style={{
                                    borderColor: plan.borderColor,
                                    background: `linear-gradient(165deg, ${plan.glowColor} 0%, rgba(17,17,17,0.95) 40%, #0d0d0d 100%)`,
                                }}
                            >
                                {/* Plan Label */}
                                <span className="pricing-plan-label">
                                    {plan.label}
                                </span>

                                {/* Plan Name */}
                                <h3 className="pricing-plan-name">
                                    {plan.name}
                                </h3>

                                {/* Price */}
                                <div className="pricing-price-row">
                                    <span className="pricing-rupee">₹</span>
                                    <span className="pricing-amount">
                                        {plan.price}
                                    </span>
                                    <span className="pricing-period">/mo</span>
                                </div>

                                {/* Divider */}
                                <div className="pricing-divider" />

                                {/* Features List */}
                                <ul className="pricing-features-list">
                                    {plan.features.map((feature, i) => (
                                        <motion.li
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{
                                                duration: 0.3,
                                                delay: index * 0.1 + i * 0.04,
                                            }}
                                            viewport={{ once: true }}
                                            className="pricing-feature-item"
                                        >
                                            <svg
                                                className="pricing-check-icon"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                                style={{
                                                    color:
                                                        plan.badgeColor ||
                                                        "#22c55e",
                                                }}
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                            <span>{feature}</span>
                                        </motion.li>
                                    ))}
                                </ul>

                                {/* CTA Button */}
                                <Link
                                    href="/contact"
                                    className={`pricing-cta pricing-cta--${plan.ctaStyle}`}
                                >
                                    {plan.cta} →
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Custom Plan CTA */}
            <section className="pricing-custom-section">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="pricing-custom-inner"
                >
                    <h2 className="pricing-custom-heading">
                        Need a Custom Plan?
                    </h2>
                    <p className="pricing-custom-sub">
                        We build bespoke solutions tailored to your exact needs.
                        Let's talk.
                    </p>
                    <Link href="/contact" className="pricing-custom-cta">
                        Contact Us →
                    </Link>
                </motion.div>
            </section>

            {/* Footer */}
        </div>
    )
}
