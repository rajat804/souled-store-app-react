import React from 'react'
import "../styles/faq.css";
export default function Faq() {
  return (
    <>
      <section className="faq-hero text-center text-white d-flex align-items-center">
        <div className="faq-container container">
            <h1>Frequently Asked Questions</h1>
            <p>Find answers to common questions about shopping at Turnms Store</p>
        </div>
    </section>

    <section className="faq-search-section">
        <div className="container">
            <div className="faq-search-box">
                <input type="text" placeholder="Search for answers..." />
                <button><i className="fas fa-search me-2"></i> Search</button>
            </div>
        </div>
    </section>

    <section className="faq-section">
        <div className="container">
            <div className="faq-section-title">
                <h2>Common Questions</h2>
                <p className="text-muted">Browse through our most frequently asked questions</p>
            </div>
            
            <div className="faq-category">
                <div className="faq-category-title">
                    <h3><i className="fas fa-shopping-bag me-2"></i> Ordering & Payments</h3>
                </div>
                
                <div className="faq-accordion accordion" id="faqOrderingAccordion">
                    <div className="faq-accordion-item">
                        <h2 className="faq-accordion-header">
                            <button className="faq-accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#faqOrdering1" aria-expanded="true">
                                What payment methods do you accept?
                            </button>
                        </h2>
                        <div id="faqOrdering1" className="accordion-collapse collapse show" data-bs-parent="#faqOrderingAccordion">
                            <div className="faq-accordion-body">
                                We accept all major credit and debit cards including Visa, MasterCard, American Express, and Discover. We also accept payments via PayPal, Google Pay, Apple Pay, and UPI for our Indian customers. Bank transfers are accepted for wholesale orders.
                            </div>
                        </div>
                    </div>
                    
                    <div className="faq-accordion-item">
                        <h2 className="faq-accordion-header">
                            <button className="faq-accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqOrdering2">
                                How do I place an order?
                            </button>
                        </h2>
                        <div id="faqOrdering2" className="accordion-collapse collapse" data-bs-parent="#faqOrderingAccordion">
                            <div className="faq-accordion-body">
                                To place an order, simply browse our collection, select your desired items, choose your size and color, and click "Add to Cart". When you're ready to complete your purchase, click the shopping cart icon and proceed to checkout. You'll need to enter your shipping information and payment details to complete your order.
                            </div>
                        </div>
                    </div>
                    
                    <div className="faq-accordion-item">
                        <h2 className="faq-accordion-header">
                            <button className="faq-accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqOrdering3">
                                Can I modify or cancel my order?
                            </button>
                        </h2>
                        <div id="faqOrdering3" className="accordion-collapse collapse" data-bs-parent="#faqOrderingAccordion">
                            <div className="faq-accordion-body">
                                You can modify or cancel your order within 1 hour of placing it. After this time, your order enters our processing system and cannot be changed. To request a modification or cancellation, please contact our customer service team immediately at support@turnmsstore.com or call +91 98765 43210.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="faq-category">
                <div className="faq-category-title">
                    <h3><i className="fas fa-shipping-fast me-2"></i> Shipping & Delivery</h3>
                </div>
                
                <div className="faq-accordion accordion" id="faqShippingAccordion">
                    <div className="faq-accordion-item">
                        <h2 className="faq-accordion-header">
                            <button className="faq-accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#faqShipping1" aria-expanded="true">
                                What are your shipping options?
                            </button>
                        </h2>
                        <div id="faqShipping1" className="accordion-collapse collapse show" data-bs-parent="#faqShippingAccordion">
                            <div className="faq-accordion-body">
                                We offer several shipping options:
                                <ul>
                                    <li><strong>Standard Shipping (3-5 business days):</strong> ₹99</li>
                                    <li><strong>Express Shipping (1-2 business days):</strong> ₹199</li>
                                    <li><strong>Free Shipping:</strong> On orders over ₹2999</li>
                                    <li><strong>Same-Day Delivery:</strong> Available in select metro cities for orders placed before 12 PM</li>
                                </ul>
                                Please note that delivery times may vary during peak seasons or due to unforeseen circumstances.
                            </div>
                        </div>
                    </div>
                    
                    <div className="faq-accordion-item">
                        <h2 className="faq-accordion-header">
                            <button className="faq-accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqShipping2">
                                Do you ship internationally?
                            </button>
                        </h2>
                        <div id="faqShipping2" className="accordion-collapse collapse" data-bs-parent="#faqShippingAccordion">
                            <div className="faq-accordion-body">
                                Yes, we ship to over 50 countries worldwide. International shipping rates are calculated at checkout based on your location and the weight of your order. Delivery times typically range from 7-14 business days depending on your location. Please note that customers are responsible for any customs duties or import taxes that may apply.
                            </div>
                        </div>
                    </div>
                    
                    <div className="faq-accordion-item">
                        <h2 className="faq-accordion-header">
                            <button className="faq-accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqShipping3">
                                How can I track my order?
                            </button>
                        </h2>
                        <div id="faqShipping3" className="accordion-collapse collapse" data-bs-parent="#faqShippingAccordion">
                            <div className="faq-accordion-body">
                                Once your order has been shipped, you'll receive a confirmation email with a tracking number and a link to track your package. You can also track your order by logging into your account on our website and visiting the "Order History" section. If you have any issues tracking your order, please contact our customer support team.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="faq-category">
                <div className="faq-category-title">
                    <h3><i className="fas fa-exchange-alt me-2"></i> Returns & Exchanges</h3>
                </div>
                
                <div className="faq-accordion accordion" id="faqReturnsAccordion">
                    <div className="faq-accordion-item">
                        <h2 className="faq-accordion-header">
                            <button className="faq-accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#faqReturns1" aria-expanded="true">
                                What is your return policy?
                            </button>
                        </h2>
                        <div id="faqReturns1" className="accordion-collapse collapse show" data-bs-parent="#faqReturnsAccordion">
                            <div className="faq-accordion-body">
                                We offer a 30-day hassle-free return policy. Items must be unworn, unwashed, and in their original condition with all tags attached. To initiate a return:
                                <ol>
                                    <li>Log in to your account and go to "Order History"</li>
                                    <li>Select the item(s) you wish to return</li>
                                    <li>Print the prepaid return label</li>
                                    <li>Package the item securely and drop it off at any designated shipping location</li>
                                </ol>
                                Refunds will be processed within 5 business days of receiving your return.
                            </div>
                        </div>
                    </div>
                    
                    <div className="faq-accordion-item">
                        <h2 className="faq-accordion-header">
                            <button className="faq-accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqReturns2">
                                Can I exchange an item for a different size?
                            </button>
                        </h2>
                        <div id="faqReturns2" className="accordion-collapse collapse" data-bs-parent="#faqReturnsAccordion">
                            <div className="faq-accordion-body">
                                Yes, we offer free exchanges for size or color within India. To exchange an item:
                                <ol>
                                    <li>Log in to your account and go to "Order History"</li>
                                    <li>Select the item you wish to exchange</li>
                                    <li>Choose the new size or color you prefer</li>
                                    <li>Print the prepaid exchange label</li>
                                    <li>Package the original item securely and drop it off</li>
                                </ol>
                                Once we receive your return, we'll ship out your new item. Please note that exchanges are subject to availability.
                            </div>
                        </div>
                    </div>
                    
                    <div className="faq-accordion-item">
                        <h2 className="faq-accordion-header">
                            <button className="faq-accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqReturns3">
                                How long does it take to process a refund?
                            </button>
                        </h2>
                        <div id="faqReturns3" className="accordion-collapse collapse" data-bs-parent="#faqReturnsAccordion">
                            <div className="faq-accordion-body">
                                Once we receive your returned item, we typically process refunds within 3-5 business days. The time it takes for the refund to appear in your account depends on your payment method:
                                <ul>
                                    <li><strong>Credit/Debit Cards:</strong> 5-10 business days</li>
                                    <li><strong>PayPal:</strong> 24-48 hours</li>
                                    <li><strong>Bank Transfer:</strong> 3-7 business days</li>
                                </ul>
                                You will receive an email confirmation once your refund has been processed.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="faq-category">
                <div className="faq-category-title">
                    <h3><i className="fas fa-tshirt me-2"></i> Product & Sizing</h3>
                </div>
                
                <div className="faq-accordion accordion" id="faqProductAccordion">
                    <div className="faq-accordion-item">
                        <h2 className="faq-accordion-header">
                            <button className="faq-accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#faqProduct1" aria-expanded="true">
                                How do I determine my correct size?
                            </button>
                        </h2>
                        <div id="faqProduct1" className="accordion-collapse collapse show" data-bs-parent="#faqProductAccordion">
                            <div className="faq-accordion-body">
                                We provide detailed size charts for each product category on our website. To find your perfect fit:
                                <ol>
                                    <li>Measure your bust/chest, waist, and hips</li>
                                    <li>Refer to the size chart specific to the item you're interested in</li>
                                    <li>Compare your measurements to the chart to determine your size</li>
                                </ol>
                                If you're between sizes, we recommend sizing up for a more comfortable fit. If you need additional assistance, our customer service team can provide personalized sizing recommendations.
                            </div>
                        </div>
                    </div>
                    
                    <div className="faq-accordion-item">
                        <h2 className="faq-accordion-header">
                            <button className="faq-accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqProduct2">
                                Are your products true to size?
                            </button>
                        </h2>
                        <div id="faqProduct2" className="accordion-collapse collapse" data-bs-parent="#faqProductAccordion">
                            <div className="faq-accordion-body">
                                Most of our products are true to size, but fit can vary depending on the style, fabric, and cut. We recommend checking the specific size chart for each item and reading customer reviews, which often include helpful fit information. If you're unsure, our customer service team is happy to provide guidance based on your measurements and preferences.
                            </div>
                        </div>
                    </div>
                    
                    <div className="faq-accordion-item">
                        <h2 className="faq-accordion-header">
                            <button className="faq-accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqProduct3">
                                How do I care for my garments?
                            </button>
                        </h2>
                        <div id="faqProduct3" className="accordion-collapse collapse" data-bs-parent="#faqProductAccordion">
                            <div className="faq-accordion-body">
                                Each garment comes with specific care instructions on the tag. In general:
                                <ul>
                                    <li>Wash similar colors together in cold water</li>
                                    <li>Turn garments inside out before washing</li>
                                    <li>Use mild detergent and avoid bleach</li>
                                    <li>Hang dry or tumble dry on low heat</li>
                                    <li>Iron at appropriate temperature for the fabric</li>
                                </ul>
                                Following these instructions will help maintain the quality and longevity of your clothing. For delicate items like silk or wool, we recommend professional dry cleaning.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    <section className="faq-contact-cta">
        <div className="container">
            <h2>Still have questions?</h2>
            <p>Our customer support team is ready to assist you with any additional questions you may have.</p>
            <button className="faq-cta-btn">Contact Support <i className="fas fa-arrow-right ms-2"></i></button>
        </div>
    </section>
    </>
  )
}
