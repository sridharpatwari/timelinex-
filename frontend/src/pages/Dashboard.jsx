import React, { useState, useEffect } from "react";
import axios from "axios";
import { Search, User, Flame, Star, LogOut, Home, Compass, Gamepad2  } from "lucide-react";
import Typewriter from "typewriter-effect";
import { useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import TargetCursor from "../components/TargetCursor";
import LogoLoop from "../components/LogoLoop";
import Footer from "../components/Footer";

const Dashboard = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");

  const [profileOpen, setProfileOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);

  const [showWelcome, setShowWelcome] = useState(false);
  const [showSearchMessage, setShowSearchMessage] = useState(false);
  const [message, setMessage] = useState("");
  const [showScrollHint, setShowScrollHint] = useState(true);

  const techLogos = [
  { src: "/logos/pic1.jpg", alt: "AI", animated: true },
  { src: "/logos/pic2.jpg", alt: "AI", animated: true },
  { src: "/logos/pic3.jpg", alt: "AI", animated: true },
  { src: "/logos/pic4.jpg", alt: "AI", animated: true },
  { src: "/logos/pic5.jpg", alt: "AI", animated: true },
];

  // USER DATA
  const [userData, setUserData] = useState({
  first_name: "",
  last_name: "",
  email: "",
  streak: 0,
  total_points: 0,
  profile_pic: "",      // ✅ added
  auth_method: "email", // ✅ optional, for future
});

  const [currentStreak, setCurrentStreak] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);

  const [editData, setEditData] = useState({
  first_name: "",
  last_name: "",
  email: "",
  profile_pic: ""       // ✅ added
});

  // THEME → SUBTHEME
  const [selectedTheme, setSelectedTheme] = useState(null);
  const [selectedSubTheme, setSelectedSubTheme] = useState(null);

  // ===================== FETCH USER DETAILS =====================
  useEffect(() => {
  if (!user?.email) return;

  axios
    .get(`http://127.0.0.1:5000/auth/user/${user.email}`)
    .then((res) => {
      setUserData(res.data);
      setCurrentStreak(res.data.streak);
      setTotalPoints(res.data.total_points);
    })
    .catch(console.error);
}, [user]);


  useEffect(() => setShowWelcome(true), []);

  useEffect(() => {
  if (!currentStreak || currentStreak < 1) return;

  const lastCelebratedStreak = Number(
    localStorage.getItem("lastCelebratedStreak") || 0
  );

  // 🎉 FIRST LOGIN EVER (streak becomes 1)
  if (currentStreak === 1 && lastCelebratedStreak === 0) {
    confetti({
      particleCount: 250,
      spread: 110,
      origin: { y: 0.6 },
    });

    localStorage.setItem("lastCelebratedStreak", "1");
    return;
  }

  // 🔥 STREAK INCREASE
  if (currentStreak > lastCelebratedStreak) {
    confetti({
      particleCount: 180,
      spread: 90,
      origin: { y: 0.6 },
    });

    localStorage.setItem(
      "lastCelebratedStreak",
      currentStreak.toString()
    );
  }
}, [currentStreak]);


  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setShowScrollHint(false);
      } else {
        setShowScrollHint(true);
      }
    };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  // ===================== UPDATE STREAK ON LOGIN =====================
  useEffect(() => {
  if (!userData.email) return;

  // Prevent multiple updates per session
  const hasUpdatedStreak = sessionStorage.getItem("streakUpdated");

  if (hasUpdatedStreak) return;
  
  axios
    .put("http://127.0.0.1:5000/auth/user/streak", {
      email: userData.email,
    })
    .then((res) => {
      if (res.data?.streak !== undefined) {
        setCurrentStreak(res.data.streak);
      }
      sessionStorage.setItem("streakUpdated", "true");
    })
    .catch((err) => {
      console.error("Streak update failed:", err);
    });
}, [userData.email]);


  // ===================== SEARCH BOX ENTER =====================
  const handleKeyPress = (e) => {
    if (e.key === "Enter" && searchQuery.trim() !== "") {
      setMessage(`We will add data for "${searchQuery}" soon!`);
      setSearchQuery("");
      setShowSearchMessage(true);
    }
  };

  // ===================== THEMES =====================
  const themes = [
  {
    name: "Politics & Wars",
    image: "/images/theme1.png", // <-- add your own image
    subThemes: [
      {
        name: "Ancient Kingdoms & Empires",
        image: "/images/subtheme1(1).png",
        events: [
          "Formation of the Mauryan Empire",
          "Ashoka's Kalinga War and conversion",
          "Rise of the Gupta Empire",
          "Chalukya and Pallava power struggles",
          "Foreign invasions (Indo-Greeks / Sakas / Huns)"
        ]
      },
      {
        name: "Medieval Conflicts",
        image: "/images/subtheme1(2).png",
        events: [
          "Establishment of Delhi Sultanate",
          "Battle of Tarain (Prithviraj Chauhan vs Muhammad Ghori)",
          "Rise of Mughal Empire under Babur",
          "Maratha expansion and Shivaji's campaigns",
          "Deccan Sultanates and Vijayanagara conflicts"
        ]
      },
      {
        name: "Colonial Period & Resistance",
        image: "/images/subtheme1(3).png",
        events: [
          "Arrival and establishment of European trading companies",
          "Battle of Plassey and British dominance",
          "The 1857 Revolt (First War of Independence)",
          "Formation of regional anti-colonial rebellions",
          "Non-cooperation and civil resistance movements"
        ]
      },
      {
        name: "Independence Movement",
        image: "/images/subtheme1(4).png",
        events: [
          "Formation of the Indian National Congress",
          "Non-Cooperation Movement",
          "Civil Disobedience Movement (Salt March era)",
          "Quit India Movement",
          "Partition and Independence of India"
        ]
      },
      {
        name: "Post-Independence Movements",
        image: "/images/subtheme1(5).png",
        events: [
          "Integration and reorganization of princely states (1947–56)",
          "Land reform movements and Zamindari abolition",
          "Linguistic reorganization and statehood movements",
          "Emergency resistance and restoration of democracy (1975–77 aftermath)",
          "Regional autonomy and identity-based movements (late 20th century)"
        ]
      },
      {
        name: "Modern Political Movements",
        image: "/images/subtheme1(6).png",
        events: [
          "Post-independence nation-building and constitution adoption",
          "Liberalization and economic policy reforms",
          "Rise of regional political parties",
          "Major protest movements (e.g., anti-corruption, farmers' protests)",
          "Social-media era political mobilization"
        ]
      }
    ]
  },

  {
    name: "Culture & Arts",
    image: "/images/theme2.png",
    subThemes: [
      {
        name: "Architecture & Monuments",
        image: "/images/subtheme2(1).png",
        events: [
          "Construction of major ancient temples and stupas",
          "Development of Indo-Islamic architecture (e.g., Qutb complex)",
          "Mughal architectural masterpieces (e.g., Taj Mahal)",
          "Colonial-era civic architecture and public buildings",
          "Modern heritage conservation and restoration projects"
        ]
      },
      {
        name: "Music & Dance",
        image: "/images/subtheme2(2).png",
        events: [
          "Classical music traditions consolidated (Hindustani & Carnatic)",
          "Court patronage of classical dance forms",
          "Revival movements for regional folk music",
          "Emergence of film music and playback singing",
          "Contemporary fusion and world-music collaborations"
        ]
      },
      {
        name: "Literature & Poetry",
        image: "/images/subtheme2(3).png",
        events: [
          "Classical Sanskrit epics and poetry traditions",
          "Bhakti and Sufi literary movements",
          "Development of regional language literatures",
          "Colonial-era print culture and modern prose emergence",
          "Post-independence literary movements and modernism"
        ]
      },
      {
        name: "Painting & Sculpture",
        image: "/images/subtheme2(4).png",
        events: [
          "Ancient rock-cut sculptures and temple carvings",
          "Medieval miniature painting traditions (Mughal/Rajput)",
          "Colonial-period academic painting and photography influence",
          "Modernist and nationalist art movements",
          "Contemporary Indian art exhibitions and global shows"
        ]
      },
      {
        name: "Festivals & Traditions",
        image: "/images/subtheme2(5).png",
        events: [
          "Traditional harvest and seasonal festivals",
          "Religious festival celebrations across regions",
          "Regional folk festival and ritual continuity",
          "Colonial-era impact on public festival practices",
          "Modern public festivals, cultural revival and tourism"
        ]
      }
    ]
  },

  {
    name: "Science & Technology",
    image: "/images/theme3.png",
    subThemes: [
      {
        name: "Ancient Science & Knowledge",
        image: "/images/subtheme3(1).png",
        events: [
          "Development of classical astronomy and calendrical systems",
          "Advances in ancient mathematics and numerals",
          "Ayurvedic medical traditions and texts",
          "Early metallurgy and urban engineering (e.g., Indus cities)",
          "Transmission of scientific texts across regions"
        ]
      },
      {
        name: "Medieval Science & Innovations",
        image: "/images/subtheme3(2).png",
        events: [
          "Improvements in irrigation and agrarian technology",
          "Medieval astronomical observations and instruments",
          "Progress in metallurgy and craft technologies",
          "Development of medical and surgical practices",
          "Technological exchange via trade routes"
        ]
      },
      {
        name: "Modern Scientific Achievements",
        image: "/images/subtheme3(3).png",
        events: [
          "Establishment of modern universities and research institutes",
          "Pioneering contributions by native scientists in multiple fields",
          "Green Revolution and agricultural transformation",
          "Breakthroughs in pharmaceuticals and biotech",
          "Major national research projects and labs"
        ]
      },
      {
        name: "Space & Technology",
        image: "/images/subtheme3(4).png",
        events: [
          "Founding of national space organizations and early launches",
          "Satellite launches for communication and earth observation",
          "Interplanetary/major space missions and milestones",
          "Growth of the IT and software services industry",
          "Private-public partnerships in space and tech sectors"
        ]
      },
      {
        name: "Engineering & Industrial Advances",
        image: "/images/subtheme3(5).png",
        events: [
          "Early industrialization and railway construction",
          "Post-independence public-sector industrial projects",
          "Electrification and infrastructure expansion",
          "Information technology parks and software exports boom",
          "Manufacturing and modern industrial policy shifts"
        ]
      }
    ]
  },

  {
    name: "Economy & Trade",
    image: "/images/theme4.png",
    subThemes: [
      {
        name: "Ancient Trade & Economy",
        image: "/images/subtheme4(1).png",
        events: [
          "Indus Valley trade networks and craft production",
          "Overland and maritime trade with West and Southeast Asia",
          "Agrarian economies and taxation systems",
          "Coinage origins and early monetary exchange",
          "Market towns and caravan trade development"
        ]
      },
      {
        name: "Medieval Trade & Markets",
        image: "/images/subtheme4(2).png",
        events: [
          "Silk Route and spice trade connections",
          "Growth of medieval urban markets and guilds",
          "Maritime trade dominance of coastal polities",
          "Introduction and spread of new crops/commodities",
          "Monetary and credit institutions in medieval cities"
        ]
      },
      {
        name: "Colonial Economy & Exploitation",
        image: "/images/subtheme4(3).png",
        events: [
          "Shift to plantation and cash-crop economies under colonial rule",
          "Imposition of colonial taxation and revenue systems",
          "De-industrialization of traditional crafts",
          "Development of extractive trade routes for empire",
          "Famine, economic distress, and protest linked to policies"
        ]
      },
      {
        name: "Post-Independence Economic Development",
        image: "/images/subtheme4(4).png",
        events: [
          "Planned economy era and Five-Year Plans",
          "Industrial policy and public-sector expansion",
          "Green Revolution and food security initiatives",
          "1991 economic liberalization and reforms",
          "Growth of services sector and global integration"
        ]
      },
      {
        name: "Currency & Banking",
        image: "/images/subtheme4(5).png",
        events: [
          "Evolution of local coinage and monetary systems",
          "Establishment of modern banking institutions",
          "Nationalization of major banks (post-independence era)",
          "Financial sector reforms and modernization",
          "Digital payments and fintech transformations"
        ]
      }
    ]
  },

  {
    name: "Social Movements",
    image: "/images/theme5.png",
    subThemes: [
      {
        name: "Social Reform Movements",
        image: "/images/subtheme5(1).png",
        events: [
          "19th-century social-reform campaigns (against Sati, child marriage)",
          "Renaissance of regional social reformers and movements",
          "Temple-entry and caste-reform agitations",
          "Education and women's rights reform drives",
          "Reformist press and social-awareness campaigns"
        ]
      },
      {
        name: "Independence & Freedom Movements",
        image: "/images/subtheme5(2).png",
        events: [
          "Early reformist and nationalist societies' formation",
          "Mass movements led by national leadership",
          "Regional freedom struggles and volunteer campaigns",
          "Role of youth and student movements in independence",
          "Post-war negotiations and attainment of independence"
        ]
      },
      {
        name: "Dalit & Marginalized Movements",
        image: "/images/subtheme5(3).png",
        events: [
          "Anti-caste reform movements and leaders' mobilization",
          "Peasant and labour mobilizations representing marginalized groups",
          "Legal reforms and affirmative-policy campaigns",
          "Dalit literature, cultural movements and assertion",
          "Contemporary rights movements and political mobilization"
        ]
      },
      {
        name: "Women's Rights Movements",
        image: "/images/subtheme5(4).png",
        events: [
          "Early reformers advocating for women's education and social uplift",
          "Formation of women's organizations in colonial and post-colonial India",
          "Campaigns for equal rights, property, and employment",
          "Movements addressing gender-based violence and discrimination",
          "Modern feminist movements and digital-era activism"
        ]
      },
      {
        name: "Environmental & Regional Movements",
        image: "/images/subtheme5(5).png",
        events: [
          "Chipko Movement for forest protection",
          "Narmada Bachao Andolan",
          "Save Silent Valley movement",
          "Regional autonomy and self-determination protests",
          "Modern climate and conservation activism"
        ]
      }
    ]
  },

    {
  name: "Religion & Philosophy",
  image: "/images/theme6.png",
  subThemes: [
    {
      name: "Ancient Religious & Spiritual Traditions",
      image: "/images/subtheme6(1).png",
      events: [
        "Vedic rituals and early Upanishadic philosophy",
        "Rise of Buddhism and Jainism",
        "Spread of early Hindu philosophies and schools",
        "Formation of religious texts and doctrines",
        "Pilgrimage and sacred geography in early traditions"
      ]
    },
    {
      name: "Spread of Religions",
      image: "/images/subtheme6(2).png",
      events: [
        "Spread of Buddhism across Asia",
        "Bhakti and Sufi religious movements",
        "Christian missionary activities in India",
        "Islamic cultural influence and syncretism",
        "Global presence of Indian spiritual traditions"
      ]
    },
    {
      name: "Philosophical Movements",
      image: "/images/subtheme6(3).png",
      events: [
        "Bhakti and Sufi devotional philosophical currents",
        "Neo-Vedanta and the modern Vedantic revival",
        "Influence of Ramakrishna–Vivekananda on modern thought",
        "Marxist and socialist intellectual movements in India",
        "Post-independence secular and liberal philosophical debates"
      ]
    },
    {
      name: "Gurus & Spiritual Leaders",
      image: "/images/subtheme6(4).png",
      events: [
        "Teachings of Adi Shankaracharya",
        "Saints of Bhakti and Sufi traditions",
        "Ramakrishna Paramahamsa and Swami Vivekananda",
        "Sri Aurobindo and modern spiritual movements",
        "Contemporary gurus and international spiritual outreach"
      ]
    },
    {
      name: "Temples, Monasteries & Religious Architecture",
      image: "/images/subtheme6(5).png",
      events: [
        "Construction of early rock-cut temples and stupas",
        "Development of South Indian temple architecture",
        "Medieval mosques and Sufi dargahs",
        "Colonial and modern religious buildings",
        "Conservation of major religious heritage sites"
      ]
    },

    // ⭐ NEW SUBTHEME ADDED
    {
      name: "Mythological Events & Epics",
      image: "/images/subtheme6(6).png",   // <-- Add image in your folder
      events: [
        "Mahabharata",
        "Ramayana",
        "Bhagavad Gita"
      ]
    }
  ]
},

  {
    name: "Natural Events & Disasters",
    image: "/images/theme7.png",
    subThemes: [
      {
        name: "Earthquakes",
        image: "/images/subtheme7(1).png",
        events: [
          "1935 Quetta earthquake",
          "1950 Assam-Tibet earthquake",
          "1993 Latur earthquake",
          "2001 Bhuj earthquake",
          "2015 Nepal earthquake impact in India"
        ]
      },
      {
        name: "Floods & Droughts",
        image: "/images/subtheme7(2).png",
        events: [
          "1943 Bengal famine and drought",
          "1975–1976 Bihar floods",
          "2008 Kosi River floods",
          "2013 Uttarakhand floods",
          "Chennai floods of 2015"
        ]
      },
      {
        name: "Famines",
        image: "/images/subtheme7(3).png",
        events: [
          "Bengal famine of 1770",
          "Madras famine of 1876–78",
          "Bombay famine of 1899–1900",
          "1943 Bengal famine",
          "Food crisis of the 1960s before Green Revolution"
        ]
      },
      {
        name: "Epidemics & Pandemics",
        image: "/images/subtheme7(4).png",
        events: [
          "Plague outbreak in Bombay (1896)",
          "Spanish Flu pandemic (1918–1919)",
          "Cholera epidemics in 19th-century India",
          "Polio eradication campaign milestones",
          "COVID-19 pandemic and lockdown"
        ]
      }
    ]
  },

  {
    name: "Modern & Contemporary India",
    image: "/images/theme8.png",
    subThemes: [
      {
        name: "Political Milestones",
        image: "/images/subtheme8(1).png",
        events: [
          "Adoption of the Indian Constitution (1950)",
          "First general elections (1951–52)",
          "Emergency period (1975–77)",
          "Formation of new states and union territories",
          "India's nuclear tests (1974, 1998)"
        ]
      },
      {
        name: "Science & Technology",
        image: "/images/subtheme8(2).png",
        events: [
          "First Indian satellite Aryabhata (1975)",
          "Establishment and growth of national research institutes (CSIR/DRDO/ISRO)",
          "Chandrayaan and Mangalyaan space missions",
          "IT industry boom and software exports",
          "Advances in biotech and pharmaceuticals"
        ]
      },
      {
        name: "Cultural & Sports Achievements",
        image: "/images/subtheme8(3).png",
        events: [
          "Growth of Indian cinema and global recognition",
          "Major classical and folk arts revival movements",
          "Cricket World Cup wins and major sporting milestones",
          "International success of Indian athletes",
          "Large-scale cultural festivals and global cultural exchanges"
        ]
      },
      {
        name: "Economic Milestones",
        image: "/images/subtheme8(4).png",
        events: [
          "Five-Year Plans and planned development era",
          "Green Revolution and food security transformation",
          "1991 economic liberalization and market reforms",
          "Introduction of Goods and Services Tax (GST)",
          "Rise of services sector and startup ecosystem"
        ]
      },
      {
        name: "Social Change & Movements",
        image: "/images/subtheme8(5).png",
        events: [
          "Green Revolution and rural transformation",
          "Emergency protests and civil rights revival",
          "Anti-corruption movement (2011)",
          "Farmers’ protests (2020–2021)",
          "Digital-era social awareness campaigns and online activism"
        ]
      }
    ]
  },

  {
    name: "Sports & Games",
    image: "/images/theme9.png",
    subThemes: [
      {
        name: "Ancient & Traditional Sports",
        image: "/images/subtheme9(1).png",
        events: [
          "Ancient wrestling (Kushti) and akhara traditions",
          "Early forms of kabaddi and rural ball games",
          "Mallakhamb and traditional gymnastic practices",
          "Royal patronage of chariot and equestrian sports",
          "Preservation of traditional sports in regional festivals"
        ]
      },
      {
        name: "Classical & Modern Sports Achievements",
        image: "/images/subtheme9(2).png",
        events: [
          "India’s first Olympic medal (1900)",
          "Hockey gold medals era (1928–1956)",
          "Cricket World Cup wins (1983, 2011)",
          "Rise of badminton and tennis champions",
          "Tokyo 2020 Olympic achievements"
        ]
      },
      {
        name: "Cricket & Popular Sports",
        image: "/images/subtheme9(3).png",
        events: [
          "Evolution of Test and limited-overs cricket in India",
          "Formation and impact of the Indian Premier League (IPL)",
          "National passion for cricket and major rivalries",
          "Growth of domestic football and kabaddi leagues",
          "Celebrity athletes and commercialization of popular sports"
        ]
      },
      {
        name: "Sports Institutions & Development",
        image: "/images/subtheme9(4).png",
        events: [
          "Formation of Sports Authority of India and institutional support",
          "Launch of Khelo India and grassroots talent programs",
          "Development of sports academies and high-performance centers",
          "Government and private partnerships for infrastructure",
          "International collaborations and scholarship programs for athletes"
        ]
      },
      {
        name: "Inspirational Athletes & Legends",
        image: "/images/subtheme9(5).png",
        events: [
          "Achievements of Major Dhyan Chand",
          "PT Usha’s athletic contributions",
          "Sachin Tendulkar’s cricket milestones",
          "Mary Kom and PV Sindhu’s world titles",
          "Neeraj Chopra’s Olympic gold (2021)"
        ]
      }
    ]
  }
];

  // ===================== LOGOUT =====================
  const handleLogout = async () => {
  try {
    sessionStorage.removeItem("streakUpdated");
    localStorage.removeItem("lastCelebratedStreak");

    await axios.put("http://127.0.0.1:5000/auth/user/streak", {
      email: userData.email,
    });

    onLogout();
  } catch (err) {
    console.error("Error logging out", err);
    onLogout();
  }
};


  // ===================== UI COMPONENTS =====================

  const renderExploreThemes = () => (
    <div className="flex flex-col items-center py-8 animate-fadeIn">
      <h2 className="text-4xl font-bold text-[#b95c50] mb-8 text-center">
        Explore Historical Themes
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full">
        {themes.map((theme, idx) => (
          <div
            key={idx}
            role="button"
            onClick={() => {
              setSelectedTheme(theme);
              setSelectedSubTheme(null);
            }}
            className="p-6 bg-white rounded-xl shadow-lg cursor-pointer hover:shadow-2xl transition"
          >
            <img src={theme.image} className="w-full h-40 object-cover rounded-lg mb-4" />
            <h3 className="text-lg font-bold text-[#b95c50] text-center">{theme.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSubThemes = () => (
    <div className="animate-fadeIn">
      <div className="p-4">
        <button
          onClick={() => {
            setSelectedTheme(null);
            setSelectedSubTheme(null);
          }}
          className="px-4 py-2 text-sm text-[#b95c50] hover:underline font-medium bg-transparent"
        >
          ← Back to Themes
        </button>
      </div>

      <h2 className="text-4xl font-bold text-[#b95c50] mb-6 text-center">
        {selectedTheme.name} - SubThemes
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full mx-auto py-8">
        {selectedTheme.subThemes.map((sub, idx) => (
          <div
            key={idx}
            role="button"
            onClick={() => {
              setSelectedSubTheme(sub);
            }}
            className="p-4 bg-white rounded-xl shadow-lg cursor-pointer hover:shadow-2xl transition"
          >
            <img src={sub.image} className="w-full h-40 object-cover rounded-lg mb-4" />
            <h3 className="text-sm text-[#b95c50] font-semibold text-center">{sub.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );

  const renderEvents = () => (
    <div className="animate-fadeIn">
      <div className="p-4 flex gap-4">
        <button
          onClick={() => setSelectedSubTheme(null)}
          className="px-4 py-2 text-sm text-[#b95c50] hover:underline font-medium bg-transparent"
        >
          ← Back to Sub-Themes
        </button>

        <button
          onClick={() => {
            setSelectedTheme(null);
            setSelectedSubTheme(null);
          }}
          className="px-4 py-2 text-sm text-[#b95c50] hover:underline font-medium bg-transparent"
        >
          ← Back to Themes
        </button>
      </div>

      <h2 className="text-4xl font-bold text-[#b95c50] mb-6 text-center">
        {selectedSubTheme.name} — Events
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full mx-auto py-8">
        {selectedSubTheme.events.map((eventName, idx) => (
          <div key={idx} className="p-4 bg-white rounded-xl shadow-lg hover:shadow-2xl">
            <img src="/images/events.png" className="w-full h-40 object-cover rounded-lg mb-4" />

            <h3 className="text-lg text-[#b95c50] font-semibold text-center">
              {eventName}
            </h3>

            <button
              onClick={() =>
                navigate(
                  `/event-details/${encodeURIComponent(
                    selectedTheme.name
                  )}/${encodeURIComponent(selectedSubTheme.name)}/${encodeURIComponent(
                    eventName
                  )}`
                )
              }
              className="w-full mt-4 px-4 py-2 bg-[#b95c50] text-white rounded-lg hover:bg-[#a24d42]"
            >
              Explore
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderExploreSection = () => {
    if (selectedSubTheme) return renderEvents();
    if (selectedTheme) return renderSubThemes();
    return renderExploreThemes();
  };

  const renderHomeContent = () => (
    <div className="animate-fadeIn px-6">

      {/* WELCOME TEXT */}
      {showWelcome && (
        <div className="mb-2 mt-2 text-xl font-bold text-[#b95c50]">
          <Typewriter
            options={{
              strings: [`Welcome to TimelineX, ${userData.first_name || "Explorer"}!`],
              autoStart: true,
              loop: true,
              delay: 75
            }}
          />
        </div>
      )}

      {/* ================= HERO SECTION ================= */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">

        {/* LEFT → TEXT */}
        <div>
          <h3 className="text-7xl font-bold mb-6 text-[#b95c50] leading-tight">
            Journey through time, one story at a time
          </h3>

          <p className="text-gray-700 leading-relaxed mb-8 max-w-2xl text-lg">
            Uncover the empires, legends, revolutions, and forgotten voices that shaped
            our world — all brought to life through immersive stories, visuals, and sound.
          </p>

          <button
            onClick={() => setActiveSection("explore")}
            className="px-6 py-3 bg-[#b95c50] text-white rounded-xl shadow-md hover:bg-[#a24d42]"
          >
            Explore History
          </button>
        </div>

        {/* RIGHT → IMAGE */}
        <div className="flex justify-center md:justify-end">
          <img
            src="/images/images.jpg"
            alt="Historical illustration"
            className="w-full max-w-md rounded-xl shadow-lg object-cover"
          />
        </div>
      </div>

      {/* ================= SCROLL DOWN INDICATOR ================= */}
      {showScrollHint && (
      <div className="mt-20 flex justify-center transition-opacity duration-500">
        <span className="text-sm text-gray-500 animate-bounce">
          ↓ Scroll down
        </span>
      </div>
    )}

    {/* ================= LOGO LOOP SECTION ================= */}
    <div className="mt-24 mb-24 w-full flex justify-center">
      <div className="w-full max-w-6xl relative overflow-hidden">

        <p className="text-center text-4xl font-bold tracking-widest text-[#b95c50] mb-14">
          Everything You Need to Learn History Smarter
        </p>

        <LogoLoop
          logos={techLogos}
          speed={200}
          direction="left"
          logoHeight={200}
          gap={0}
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          fadeOutColor="#f3f0e9"
          ariaLabel="Technology used in TimelineX"
        />
      </div>
    </div>

  </div>
);

const renderStreakTracker = () => (
  <div className="w-full flex justify-center animate-fadeIn">
    <div className="w-full max-w-5xl px-4 flex flex-col items-center">

      {/* ===== TITLE ===== */}
      <h2 className="text-4xl md:text-5xl font-extrabold text-[#b95c50] text-center mt-12">
        Your Historical Streak
      </h2>
      <p className="text-gray-600 text-center mt-2 mb-12">
        Keep exploring history every day to grow your streak 🚀
      </p>

      {/* ===== STATS CARDS ===== */}
      <div className="flex flex-col sm:flex-row gap-10 justify-center mb-10">

        {/* 🔥 STREAK */}
        <div className="w-64 h-72 rounded-3xl bg-gradient-to-br from-[#ffe2df] to-[#f8c9c3] shadow-xl flex flex-col items-center justify-center">
          <Flame className="w-14 h-14 text-[#ff6e6e] mb-4" />
          <p className="text-6xl font-extrabold text-[#b95c50]">
            {currentStreak}
          </p>
          <p className="text-sm tracking-widest mt-2 text-[#6b4c4c]">
            DAYS IN A ROW
          </p>

          <div className="mt-6 w-3/4 h-2 bg-white/60 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#ff6e6e]"
              style={{ width: `${Math.min(currentStreak * 10, 100)}%` }}
            />
          </div>
        </div>

        {/* ⭐ POINTS */}
        <div className="w-64 h-72 rounded-3xl bg-gradient-to-br from-[#e0f8f8] to-[#bdeeee] shadow-xl flex flex-col items-center justify-center">
          <Star className="w-14 h-14 text-[#00b8c9] mb-4" />
          <p className="text-6xl font-extrabold text-[#2d6b73]">
            {totalPoints}
          </p>
          <p className="text-sm tracking-widest mt-2 text-[#46777d]">
            TOTAL POINTS
          </p>
          <p className="text-xs mt-4 text-center text-[#46777d] px-4">
            Earn points by exploring more events
          </p>
        </div>
      </div>

      {/* ===== MOTIVATION ===== */}
      <p className="text-center text-gray-700 mb-16">
        {currentStreak < 5
          ? "Great start! Keep going to unlock higher streak rewards."
          : "Amazing consistency! You're becoming a history master 🏆"}
      </p>

      {/* ===== MILESTONES ===== */}
      <h3 className="text-2xl font-bold text-[#b95c50] mb-8">
        Streak Milestones
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-20">
        {[1, 3, 7, 30].map((days) => {
          const unlocked = currentStreak >= days;
          return (
            <div
              key={days}
              className={`w-32 h-32 rounded-2xl flex flex-col items-center justify-center shadow-md ${
                unlocked
                  ? "bg-[#ffe2df]"
                  : "bg-gray-200 opacity-60"
              }`}
            >
              <div className="text-3xl mb-2">
                {unlocked ? "🏅" : "🔒"}
              </div>
              <p className="font-bold text-[#b95c50]">{days} Days</p>
              <p className="text-xs text-gray-600">
                {days === 1
                  ? "Beginner"
                  : days === 3
                  ? "Explorer"
                  : days === 7
                  ? "Historian"
                  : "Time Master"}
              </p>
            </div>
          );
        })}
      </div>

      {/* ===== RECENT ACTIVITY ===== */}
      <h3 className="text-2xl font-bold text-[#b95c50] mb-6">
        Recent Activity
      </h3>

      <div className="grid grid-cols-7 gap-3 mb-4">
        {Array.from({ length: 14 }).map((_, i) => {
          const active = i < currentStreak;
          return (
            <div
              key={i}
              className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                active
                  ? "bg-[#b95c50] text-white"
                  : "bg-gray-200"
              }`}
            >
              {active && "🔥"}
            </div>
          );
        })}
      </div>

      <p className="text-sm text-gray-600 mb-10">
        Each 🔥 represents a day you explored history
      </p>

      {/* ===== CTA ===== */}
      <button
        onClick={() => setActiveSection("explore")}
        className="mb-20 px-8 py-3 rounded-xl bg-[#b95c50] text-white shadow-md hover:bg-[#a24d42]"
      >
        Continue Exploring
      </button>

    </div>
  </div>
);

  const renderContent = () => {
    if (showSearchMessage)
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 animate-fadeIn">
          <h2 className="text-4xl font-bold text-[#b95c50] mb-4">Oops! No results found.</h2>
          <p className="text-gray-600 text-lg max-w-xl mb-8">{message}</p>
          <button
            onClick={() => {
              setActiveSection("home");
              setShowSearchMessage(false);
            }}
            className="px-6 py-3 bg-[#b95c50] text-white rounded-xl hover:bg-[#a24d42]"
          >
            Return to Home
          </button>
        </div>
      );

  const renderGamesSection = () => (
  <div className="w-full flex flex-col items-center animate-fadeIn">

    {/* Title */}
    <h2 className="text-4xl font-bold text-[#b95c50] mb-4">
      🎮 TimelineX Games
    </h2>

    <p className="text-gray-600 mb-10 text-center max-w-xl">
      Learn history the fun way — play interactive games and test your knowledge.
    </p>

    {/* Game Card */}
    <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden">

      {/* Game Header */}
      <div className="flex justify-between items-center px-6 py-4 bg-[#fbe5e0]">
        <h3 className="text-xl font-semibold text-[#b95c50]">
          🏺 History Challenge Game
        </h3>

        <a
          href="/games/histgame/index.html"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 text-sm bg-[#b95c50] text-white rounded-lg hover:bg-[#a24d42]"
        >
          Open Fullscreen
        </a>
      </div>

      {/* IFRAME */}
      <iframe
        src="/games/histgame/index.html"
        title="History Game"
        className="w-full h-[600px] border-none"
      />
    </div>

  </div>
);

    if (activeSection === "explore") return renderExploreSection();
    if (activeSection === "streak") return renderStreakTracker();
    if (activeSection === "games") return renderGamesSection();
    return renderHomeContent();
  };

  return (
    <div
      className="w-screen min-h-screen overflow-y-auto overflow-x-hidden transition-colors"
      style={{
        background: "#f3f0e9",
        color: "#000"
      }}
    >

    {/* 🎯 GLOBAL CUSTOM CURSOR (ONLY ONCE) */}
    <TargetCursor
      spinDuration={2}
      hideDefaultCursor={true}
      parallaxOn={true}
    />

  {/* -------------------- NAVBAR -------------------- */}
  <header
    className="w-full flex justify-center py-4 sticky top-0 z-50"
    style={{
      
      backdropFilter: "blur(6px)"
    }}
  >
    <div
      className="
        flex items-center justify-between
        w-[95%] max-w-7xl px-6 py-3
        rounded-full
        border border-white/30
        backdrop-blur-xl backdrop-saturate-150
        bg-[#c47566]
        shadow-[0_12px_30px_rgba(0,0,0,0.15)]
      "
    >
      {/* LEFT → LOGO */}
      <h1
        className="text-xl font-bold cursor-target select-none"
        style={{ color: "#f3f0e9" }}
      >
        TimelineX
      </h1>

      {/* CENTER → NAV ITEMS */}
      <nav className="flex space-x-6 absolute left-1/2 transform -translate-x-1/2">
        {[
          { id: "home", icon: Home },
          { id: "explore", icon: Compass},
          { id: "streak", icon: Flame},
          { id: "games", icon: Gamepad2},
        ].map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => {
              setActiveSection(id);
              if (id !== "explore") {
                setSelectedTheme(null);
                setSelectedSubTheme(null);
              }
            }}
            className="
              group relative flex flex-col items-center
              px-2 py-1 text-sm font-medium
              bg-transparent text-[#f3f0e9]
              focus:outline-none border-none
              cursor-target
            "
          >
            {/* ICON */}
            <Icon className="w-5 h-5 mb-1" />

            {/* SMALL LABEL */}
            <span className="text-[10px] opacity-70">
              {label}
            </span>

            {/* ACTIVE + HOVER UNDERLINE */}
            <span
              className={`
                absolute left-0 -bottom-1 h-[2px] bg-[#f0d8b8]
                transition-all duration-300
                ${
                  activeSection === id
                    ? "w-full opacity-100"
                    : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
                }
              `}
            />
          </button>
        ))}
      </nav>

      {/* RIGHT → SEARCH + PROFILE */}
      <div className="flex items-center space-x-4">
        {/* SEARCH */}
        <div
          className="flex items-center px-4 py-2 rounded-xl shadow-md cursor-target"
          style={{ background: "#c47566" }}
        >
          <Search className="w-4 h-4 mr-3 text-white" />
          <input
            type="text"
            placeholder="Search history..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            className="bg-transparent outline-none placeholder-white text-white w-40"
          />
        </div>

        {/* PROFILE */}
        <div className="relative">
          <div
            className="p-2 bg-[#c47566] rounded-full cursor-pointer cursor-target"
            onClick={() => setProfileOpen(!profileOpen)}
          >
            <User className="w-6 h-6 text-white" />
          </div>

          {profileOpen && (
            <div className="absolute top-14 right-0 w-80 bg-white rounded-xl shadow-lg p-6 z-50">
              <div className="flex items-center space-x-4 mb-6 border-b pb-4">
                <div className="w-16 h-16 bg-[#3d5b59] rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold">
                    {userData.first_name} {userData.last_name}
                  </h3>
                  <p className="text-sm opacity-70">{userData.email}</p>

                  <div className="flex items-center mt-1">
                    <Flame className="w-4 h-4 text-orange-500 mr-1" />
                    <span className="text-sm">{currentStreak} day streak</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setEditProfileOpen(true)}
                className="w-full mb-2 bg-blue-100 text-blue-800 py-2 rounded-lg hover:bg-blue-200"
              >
                ✏️ Edit Profile
              </button>

              <button
                onClick={handleLogout}
                className="w-full bg-[#b5e5cf] py-2 rounded-lg hover:bg-[#a24d42] hover:text-white"
              >
                <LogOut className="w-4 h-4 inline mr-2" /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  </header>

      {/* -------------------- MAIN SECTION -------------------- */}
      <main className="pt-5 flex justify-center overflow-hidden">
        <div className="w-[95%] max-w-7xl px-6">
          {renderContent()}
        </div>
      </main>

      {/* -------------------- EDIT PROFILE MODAL -------------------- */}
        {editProfileOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
            <div className="bg-white w-96 rounded-xl p-6 shadow-lg animate-fadeIn relative">

              {/* Close Button */}
              <button
                onClick={() => setEditProfileOpen(false)}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
              >
                ✖
              </button>

              <h2 className="text-2xl font-bold text-[#b95c50] mb-4 text-center">
                Edit Profile
              </h2>

              {/* Profile Picture */}
              <div className="flex flex-col items-center mb-4">
                <img
                  src={
                    editData.profile_pic ||
                    userData.profile_pic ||
                    "/images/default-profile.png"
                  }
                  className="w-24 h-24 rounded-full object-cover shadow-md border-2 border-[#b95c50]"
                  alt="Profile"
                />

                <label className="mt-3 cursor-pointer text-sm text-blue-600 hover:underline">
                  Change Profile Photo
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setEditData({ ...editData, profile_pic: reader.result });
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                </label>
              </div>

              {/* Input Fields */}
              <div className="space-y-3">
                <input
                  className="w-full px-4 py-2 border rounded-lg bg-white"
                  value={editData.first_name}
                  onChange={(e) =>
                    setEditData({ ...editData, first_name: e.target.value })
                  }
                  placeholder="First Name"
                />

                <input
                  className="w-full px-4 py-2 border rounded-lg bg-white"
                  value={editData.last_name}
                  onChange={(e) =>
                    setEditData({ ...editData, last_name: e.target.value })
                  }
                  placeholder="Last Name"
                />

                <input
                  className="w-full px-4 py-2 border rounded-lg bg-white"
                  value={editData.email}
                  onChange={(e) =>
                    setEditData({ ...editData, email: e.target.value })
                  }
                  placeholder="Email"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between mt-6">
                <button
                  onClick={() => setEditProfileOpen(false)}
                  className="px-4 py-2 bg-gray-200 rounded-lg"
                >
                  Cancel
                </button>

                <button
                  onClick={async () => {
                    try {
                      await axios.put(
                        "http://127.0.0.1:5000/auth/user/update",
                        {
                          old_email: userData.email,
                          ...editData,
                        }
                      );

                      alert("Profile updated!");

                      setUserData({ ...userData, ...editData });
                      setEditProfileOpen(false);
                    } catch (err) {
                      alert("Failed to update profile");
                      console.error(err);
                    }
                  }}
                  className="px-4 py-2 bg-[#b95c50] text-white rounded-lg hover:bg-[#a24d42]"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
        {/* -------------------- FOOTER -------------------- */}
        {activeSection === "home" && <Footer />}
      </div> 
  );
};

export default Dashboard;