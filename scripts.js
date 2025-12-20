// ============================================
// ULTIMATE LANDING PAGE JAVASCRIPT
// Google Ads Compliant + Conversion Tracking
// ============================================

window.dataLayer = window.dataLayer || [];

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // CALL TRACKING
    // ============================================
    
    const trackCall = (location) => {
        window.dataLayer.push({
            event: 'call_button_click',
            phone: '+18442129167',
            location: location,
            timestamp: new Date().toISOString()
        });
        console.log('📞 Call Event Tracked:', location);
    };

    // Track all phone links
    document.querySelectorAll('a[href^="tel:"]').forEach(link => {
        link.addEventListener('click', function() {
            let location = 'unknown';
            
            if (this.classList.contains('sticky-cta-btn')) {
                location = 'mobile_sticky_footer';
            } else if (this.classList.contains('header-cta')) {
                location = 'header';
            } else if (this.classList.contains('mega-cta')) {
                location = 'hero_primary';
            } else if (this.classList.contains('process-cta-btn')) {
                location = 'process_section';
            } else if (this.classList.contains('urgency-cta-button')) {
                location = 'urgency_cta';
            } else if (this.classList.contains('routes-cta-btn')) {
                location = 'routes_section';
            } else if (this.classList.contains('footer-phone-mega')) {
                location = 'footer';
            }
            
            trackCall(location);
        });
    });
    
    // ============================================
    // DYNAMIC YEAR
    // ============================================
    
    const copyrightElement = document.querySelector('.footer-copyright');
    if (copyrightElement) {
        const currentYear = new Date().getFullYear();
        copyrightElement.textContent = `© ${currentYear} Airflight. All rights reserved.`;
    }
    
    // ============================================
    // SCROLL ANIMATIONS (Optional Enhancement)
    // ============================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for fade-in animation
    document.querySelectorAll('.proof-card, .step-card, .testimonial-box, .service-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // ============================================
    // MOBILE STICKY BAR BEHAVIOR - FIXED TO SHOW IMMEDIATELY
    // ============================================
    
    const stickyBar = document.querySelector('.mobile-sticky-bar');
    
    if (stickyBar) {
        // Show sticky bar immediately on mobile
        stickyBar.style.transform = 'translateY(0)';
        stickyBar.style.transition = 'transform 0.3s ease';
    }
    
    console.log('✅ Airflight Landing Page Initialized');
});
