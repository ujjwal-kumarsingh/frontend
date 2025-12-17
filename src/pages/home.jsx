import { useEffect, useState } from "react";
import "./Home.css";
import ChatbotWidget from "../components/ChatbotWidget";


 
  

export default function Home() {
  
  const slides = [
  "/img/slide-1.jpg",
  "/img/slide-2.jpg",
  "/img/slide-3.jpg",
];
const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 4500);
    return () => clearInterval(t);
  },[slides.length] );
  

  return (
    <div className="home">
      {/* Full-bleed hero carousel */}
      <section className="full-bleed">
        <div className="carousel-wrapper">
          <div
            className="carousel-slide"
            style={{ backgroundImage: `url(${slides[index]})` }}
          >
            <div className="carousel-overlay" />
            <div className="carousel-content">
              <p className="welcome-text">WELCOME TO GRAPHIC TRADES</p>
              <h1 className="heading-3d">INNOVATE • INTEGRATE • INFRASTRUCTURE</h1>
              <p className="sub-text">
                GTPL is a software development and IT services company that focuses on delivering innovative, scalable,
  and cost-effective digital solutions. The company provides services ranging from web development, 
  mobile app development, and custom software solutions to IT consulting and support.
              </p>
            </div>


            <div className="carousel-dots">
              {slides.map((_, i) => (
                <span
                  key={i}
                  className={`dot ${i === index ? "active" : ""}`}
                  onClick={() => setIndex(i)} 
                  
                />
              ))}
              
              
              <ChatbotWidget />
            </div>
          </div>
        </div>
      </section>      
      {/* Category tiles */}
      <section className="full-bleed">
        <div className="category-grid">
          {[
            {
              title: "Home",
              img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=1200&auto=format&fit=crop",
              desc: "Make your home shine",
            },
            {
              title: "Fashion",
              img: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1200&auto=format&fit=crop",
              desc: "Styles from ₹299",
            },
            {
              title: "Electronics",
              img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop",
              desc: "Up to 55% off",
            },
            {
              title: "Automotive",
              img: "https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=1200&auto=format&fit=crop",
              desc: "Essentials up to 60% off",
            },
          ].map((item, i) => (
            <div className="category-card" key={i}>
              <img src={item.img} alt={item.title} />
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
      

      {/* Deals grid */}
      <section className="full-bleed">
        <div className="deals">
          <h2>Today’s Deals</h2>
          <div className="deals-grid">
            {[
              {
                title: "Smartwatch",
                img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop",
                price: "₹2,999",
              },
              {
                title: "Headphones",
                img: "https://images.unsplash.com/photo-1526178616916-3b1e2b6dc6b2?q=80&w=1200&auto=format&fit=crop",
                price: "₹1,499",
              },
              {
                title: "Running Shoes",
                img: "https://images.unsplash.com/photo-1559056199-641a0e6f4339?q=80&w=1200&auto=format&fit=crop",
                price: "₹1,999",
              },
            ].map((deal, i) => (
              <div className="deal-card" key={i}>
                <img src={deal.img} alt={deal.title} />
                <h4>{deal.title}</h4>
                <p>{deal.price}</p>
                <button>Add to Cart</button>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="services-full">
  <div className="section-header text-center">
    <p className="sub-heading">OUR SERVICES</p>
    <h2 className="main-heading">Our Service Is Creative &amp; Decent</h2>
  </div>

  <div className="row g-4 no-gutters">
    {[
      {
        title: "Artificial Intelligence & Machine Learning",
        desc: "We create AI-driven applications that simulate human intelligence, enabling automation, decision-making, and personalized interactions.",
        icon: "fas fa-brain",
        img: "/img/service-1.jpg",
      },
      {
        title: "Software Development",
        desc: "Custom applications designed for enterprise scalability, performance, and user experience.",
        icon: "fas fa-laptop-code",
        img: "/img/service-2.jpg",
      },
      {
        title: "System Integration Services",
        desc: "Seamless integration of IT infrastructure to enable digital transformation.",
        icon: "fas fa-network-wired",
        img: "/img/service-3.jpg",
      },
      {
        title: "Cybersecurity & Network",
        desc: "Protecting organizations against cyber threats with next-gen security.",
        icon: "fas fa-shield-alt",
        img: "/img/service-4.jpg",
      },
      {
        title: "Consulting & Project Management",
        desc: "Strategic guidance for IT projects — from planning and evaluation to execution and auditing.",
        icon: "fas fa-tasks",
        img: "/img/service-5.jpg",
      },
      {
        title: "IT Trading & Business Support",
        desc: "Supporting IT-enabled businesses with trade and partnerships.",
        icon: "fas fa-headset",
        img: "/img/service-6.jpg",
      },
    ].map((s, i) => (
      <div className="col-lg-4 col-md-6" key={i}>
        <div className="service-card">
          <div className="service-img">
            <img src={s.img} alt={s.title} />
          </div>
          <div className="service-body">
            <div className="service-icon">
              <i className={s.icon}></i>
            </div>
            <h4>{s.title}</h4>
            <p>{s.desc}</p>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>
<section className="recent-projects">
  <div className="container">
    <div className="text-center mb-5">
  <p className="text-uppercase text-secondary fs-5 mb-0">Our Projects</p>
  <h2 className="display-5 text-capitalize">Recent Completed Projects</h2>
</div>


    <div className="row g-4">
      {[
        {
          img: "img/project-1.jpg",
          title: "Modern Office Interior",
          desc: "Glass partitions and ergonomic workstations for a productive workspace.",
        },
        {
          img: "img/project-2.jpg",
          title: "Conference Room",
          desc: "Wooden flooring and collaborative layout for high-level meetings.",
        },
        {
          img: "img/project-3.jpg",
          title: "Executive Hallway",
          desc: "Elegant wooden paneling with ambient lighting.",
        },
        {
          img: "img/project-4.jpg",
          title: "Spacious Office Area",
          desc: "Open layout with modular desks and smart lighting.",
        },
        {
          img: "img/project-5.jpg",
          title: "Decorated Corridor",
          desc: "Ceiling lights and wall accents for a premium feel.",
        },
        
      ].map((project, i) => (
        <div className="col-md-4" key={i}>
          <div className="project-card">
            <img src={project.img} alt={project.title} className="img-fluid rounded mb-3" />
            <h5>{project.title}</h5>
            <p className="text-muted">{project.desc}</p>
          </div>
        </div>
      ))}
    </div>

    

    {/* Video Section */}
    <div className="video-container text-center my-5">
      <video
        autoPlay
        muted
        loop
        playsInline
        width="100%"
        style={{ maxHeight: "500px", objectFit: "cover", borderRadius: "10px" }}
      >
        <source src="videos/MahaSEOC.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>

    {/* More Projects Button */}
    <div className="text-center mt-4">
      <a className="btn btn-secondary py-3 px-5" href="#">
        More Projects
      </a>
    </div>
  </div>
</section>
<section className="team-inline py-5">
  <div className="container">
    <div className="text-center mb-5 team-heading-box">
  <p className="team-subtitle">OUR TEAM</p>
  <h2 className="team-title">Expert Team Members</h2>
</div>


    {/* One-line row */}
    <div className="team-row">
      {/* Ajay */}
      <div className="team-card">
        <img src="img/team-1.jpg" alt="Ajay Maitin" className="team-img" />
        <div className="team-text text-center">
          <h4 className="mb-1">Ajay Maitin</h4>
          <p className="text-muted mb-0">CEO</p>
        </div>
      </div>

      {/* Dilip */}
      <div className="team-card">
        <img src="img/team-2.jpg" alt="Dilip Kumar" className="team-img" />
        <div className="team-text text-center">
          <h4 className="mb-1">Dilip Kumar</h4>
          <p className="text-muted mb-0">Director</p>
        </div>
      </div>
    </div>
  </div>
</section>
<section className="awards-section">
  <div className="overlay-gradient"></div>

  <div className="container">
    <h2 className="section-title heading-3d-lg text-center mb-5">
      <i className="fas fa-trophy"></i> <strong>Awards & Recognitions</strong>
    </h2>

    <div className="main-award card-glass heading-3d-block mb-4">
      <h3>
        <i className="fas fa-medal"></i> <strong>Special Recognition National Award</strong>
      </h3>
      <ul>
        <li><strong>Presented by:</strong> Government of India, Ministry of MSME</li>
        <li><strong>Minister:</strong> Virbhadra Singh (28th September 2007)</li>
        <li><strong>Category:</strong> Outstanding Entrepreneurship</li>
        <li><strong>Awarded to:</strong> Graphic Trades Pvt. Ltd.</li>
        <li><strong>Award Includes:</strong> Trophy & Cash Award</li>
      </ul>
    </div>

    <div className="awards-grid">
      {[
        "🏆 CRN Gold Gala Winner – East & Corporate",
        "🎖️ Final CRN Nominee – National Corporate Award",
        "🏅 Best SI Partner – Luminous & Nexus",
        "🥇 Achiever Partner – Acer",
        "🏆 Excellence in Business – HCL Info Ltd",
        "🎖️ Customer Appreciation – Hindustan Unilever Ltd.",
        "🏅 Felicitations – Sainik Schools (MOD)",
        "🥇 Excellent Training Award – BIADA",
        "🏆 Indian Express Award of Excellence",
        "🎖️ Outlook Recognition",
        "🏅 India Today Recognition",
      ].map((award, index) => (
        <div key={index} className="award-card card-glass heading-3d-sm">
          {award}
        </div>
      ))}
    </div>
  </div>
</section>
<section className="certifications-section">
  <div className="cert-header text-center mb-4">
    <h2>Certifications</h2>
    <p>
      We are proud to be one of the few regional IT companies certified with ISO 9001, 27001, 20001 & 14001. 
      These certifications set us apart and place us at par with national-level agencies.
    </p>
  </div>

  <div className="cert-ribbons d-flex justify-content-center flex-wrap gap-3 mb-4">
    <div className="ribbon iso-9001">ISO 9001</div>
    <div className="ribbon iso-27001">ISO 27001</div>
    <div className="ribbon iso-20001">ISO 20001</div>
    <div className="ribbon iso-14001">ISO 14001</div>
  </div>
  <div className="cert-body text-center">
    <p>
      For customers and users, these certifications offer confidence that they’re working with a reputed, internationally accredited organization. 
      For our team, it boosts pride, self-esteem, and market value—empowering people and building networks.
    </p>
  </div>
</section>
<section className="promoters-section py-5">
  <div className="container">
    <h2 className="section-title mb-5">👥 About Our Promoters</h2>

    {/* Ajay Maitin */}
    <div className="promoter-card d-flex mb-4">
      <img src="img/Ajay-maitin.jpg" alt="Ajay Maitin" className="profile-pic me-4" />
      <div className="promoter-info">
        <h3>
          Ajay Maitin <span>— CEO & Founder</span>
        </h3>
        <p>
          <strong>Message:</strong> “Education has always been the foundation of my journey. From St. Xavier’s Patna to founding Graphic Trades, my mission has been to build systems that empower institutions and government bodies with reliable IT, AV, and security solutions.”
        </p>
        <p>
          <strong>Bio:</strong> Graduated in Political Science (Hons) from Patna University. Founded Graphic Trades in 1999, later reformed as Graphic Trades Pvt. Ltd. A visionary entrepreneur who set new benchmarks in system integration across India.
        </p>
      </div>
    </div>

    {/* Dilip Kumar */}
    <div className="promoter-card d-flex mb-4">
      <img src="img/dilip-kumar.jpg" alt="Dilip Kumar" className="profile-pic me-4" />
      <div className="promoter-info">
        <h3>
          Dilip Kumar <span>— Director</span>
        </h3>
        <p>
          <strong>Message:</strong> “Life’s challenges shaped my path. After personal loss, I chose entrepreneurship to serve my hometown. Joining Graphic Trades in 2003 was a turning point—today, I’m proud to lead with purpose and passion.”
        </p>
        <p>
          <strong>Bio:</strong> MBA graduate (1998), started entrepreneurial journey in 1996. Joined Graphic Trades in 2003 and played a key role in its transformation into a leading system integrator.
        </p>
      </div>
    </div>
  </div>
</section>
<section className="clients-section py-5">
  <div className="container text-center">
    <h1 className="section-title mb-4 text-center">OUR CLIENTS</h1>

    <hr className="orange-line mb-5" />

    <div className="clients-grid">
      <div className="client-card">
        <img src="img/client-1.png" alt="Client 1" className="client-logo" />
        
      </div>
      <div className="client-card">
        <img src="img/client-2.png" alt="Client 2" className="client-logo" />
        
      </div>
      <div className="client-card">
        <img src="img/client-3.png" alt="Client 3" className="client-logo" />
        
      </div>
      <div className="client-card">
        <img src="img/client-4.png" alt="Client 4" className="client-logo" />
        
      </div>
      <div className="client-card">
        <img src="img/client-5.jpg" alt="Client 5" className="client-logo" />
        
      </div>
      <div className="client-card">
        <img src="img/client-6.png" alt="Client 6" className="client-logo" />
        
      </div>

      <div className="client-card">
        <img src="img/client-7.png" alt="Client 7" className="client-logo" />
        
      </div>
      <div className="client-card">
        <img src="img/client-8.png" alt="Client 8" className="client-logo" />
        
      </div>
      <div className="client-card">
        <img src="img/client-9.png" alt="Client 9" className="client-logo" />
        
      </div>
      <div className="client-card">
        <img src="img/client-10.png" alt="Client 10" className="client-logo" />
        
      </div>
      <div className="client-card">
        <img src="img/client-11.png" alt="Client 11" className="client-logo" />
        
      </div>
      <div className="client-card">
        <img src="img/client-12.png" alt="Client 12" className="client-logo" />
        
      </div>

      <div className="client-card">
        <img src="img/client-13.png" alt="Client 13" className="client-logo" />
        
      </div>
      <div className="client-card">
        <img src="img/client-14.png" alt="Client 14" className="client-logo" />
        
      </div>
      <div className="client-card">
        <img src="img/client-15.png" alt="Client 15" className="client-logo" />
        
      </div>
      <div className="client-card">
        <img src="img/client-16.png" alt="Client 16" className="client-logo" />
        
      </div>
      <div className="client-card">
        <img src="img/client-17.png" alt="Client 17" className="client-logo" />
        
      </div>
      <div className="client-card">
        <img src="img/client-18.png" alt="Client 18" className="client-logo" />
        
      </div>

      <div className="client-card">
        <img src="img/client-19.png" alt="Client 19" className="client-logo" />
        
      </div>
      <div className="client-card">
        <img src="img/client-20.jpg" alt="Client 20" className="client-logo" />
        
      </div>
      <div className="client-card">
        <img src="img/client-21.png" alt="Client 21" className="client-logo" />
        
      </div>
      <div className="client-card">
        <img src="img/client-22.png" alt="Client 22" className="client-logo" />
        
      </div>
      <div className="client-card">
        <img src="img/client-23.png" alt="Client 23" className="client-logo" />
        
      </div>
      <div className="client-card">
        <img src="img/client-24.png" alt="Client 24" className="client-logo" />
        
      </div>

      <div className="client-card">
        <img src="img/client-25.png" alt="Client 25" className="client-logo" />
        
      </div>
    </div>
  </div>
</section>

    <footer className="footer-section">
      <div className="footer-container">

        {/* Newsletter */}
        <div className="footer-column">
          <h3>Newsletter</h3>
          <p className="title-bold">Stay Ahead with Graphic Trades</p>
          <p>
            Subscribe to our newsletter and receive expert insights,
            tech trends, and updates.
          </p>

          <div className="newsletter-box">
            <input type="email" placeholder="Enter your email" />
            <button>SignUp</button>
          </div>
        </div>

        {/* Explore */}
        <div className="footer-column">
          <h3>Explore</h3>
          <ul>
            <li>Home</li>
            <li>Services</li>
            <li>About Us</li>
            <li>Latest Projects</li>
            <li>Testimonial</li>
            <li>Our Team</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* Our Services */}
        <div className="footer-column">
          <h3>Our Services</h3>
          <ul>
            <li>Artificial Intelligence & Machine Learning</li>
            <li>Software Development</li>
            <li>System Integration & Cloud Services</li>
            <li>Cybersecurity & Network Solutions</li>
            <li>Consulting & Project Management</li>
            <li>IT Trading & Business Support</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-column">
          <h3>Contact Info</h3>
          <p>C-15 B, S. K. Puri, Boring Road, Patna-1</p>
          <p>admin@gtplindia.com</p>
          <p>1800 8914 115</p>
        </div>
      </div>
    </footer>

    </div>
  );
}


import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


  gsap.from(".service-card", {
    scrollTrigger: ".services-full",
    y: 100,
    opacity: 0,
    rotateY: 45,
    duration: 1,
    stagger: 0.2,
  });
;

      
    



gsap.registerPlugin(ScrollTrigger);


  gsap.from(".service-card", {
    scrollTrigger: ".services-full",
    y: 100,
    opacity: 0,
    rotateY: 45,
    duration: 1,
    stagger: 0.2,
  });
 [];




import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";


function Hero3D() {
  return (
    <Canvas style={{ height: "400px" }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5,5,5]} />
      <mesh rotation={[0.5,0.5,0]}>
        <boxGeometry args={[2,2,2]} />
        <meshStandardMaterial color="orange" />
      </mesh>
      <OrbitControls />
      <ChatbotWidget />
    </Canvas>
     
    
    
    
  );
}
  
