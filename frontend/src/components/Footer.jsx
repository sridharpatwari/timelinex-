import { Github, Linkedin, Twitter, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative mt-40">

      {/* TOP CURVE */}
      <div className="absolute -top-20 left-0 w-full h-20 bg-[#f3f0e9] rounded-b-[100%]" />

      {/* MAIN FOOTER */}
      <div className="bg-gradient-to-br from-[#c47566] to-[#b95c50] text-[#f3f0e9] pt-24 pb-12 px-8">

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* BRAND */}
          <div className="space-y-4 animate-fadeIn">
            <h2 className="text-3xl font-extrabold tracking-wide">
              TimelineX
            </h2>
            <p className="text-sm opacity-80 leading-relaxed">
              Discover history through immersive timelines, stories,
              and interactive learning experiences.
            </p>
          </div>

          {/* EXPLORE */}
          <div className="space-y-3">
            <h3 className="font-bold text-lg">Explore</h3>
            {[
              "Politics & Wars",
              "Culture & Arts",
              "Science & Technology",
              "Social Movements",
            ].map((item) => (
              <p
                key={item}
                className="text-sm opacity-80 hover:opacity-100 hover:translate-x-1 transition cursor-pointer"
              >
                → {item}
              </p>
            ))}
          </div>

          {/* FEATURES */}
          <div className="space-y-3">
            <h3 className="font-bold text-lg">Features</h3>
            {[
              "Today in History",
              "Visual Timelines",
              "Daily Streaks",
              "History Games",
            ].map((item) => (
              <p
                key={item}
                className="text-sm opacity-80 hover:opacity-100 hover:translate-x-1 transition cursor-pointer"
              >
                → {item}
              </p>
            ))}
          </div>

          {/* CONNECT */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Connect</h3>

            <div className="flex gap-4">
              {[Github, Linkedin, Twitter, Mail].map((Icon, i) => (
                <div
                  key={i}
                  className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition transform hover:-translate-y-1 cursor-pointer"
                >
                  <Icon className="w-5 h-5" />
                </div>
              ))}
            </div>

            <p className="text-xs opacity-70">
              Learn history smarter, every day 🚀
            </p>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="my-10 h-[1px] bg-white/20" />

        {/* BOTTOM */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm opacity-80 gap-4">

          <p>
            © {new Date().getFullYear()} TimelineX. All rights reserved.
          </p>

          <p className="hover:opacity-100 transition cursor-pointer">
            Built with ❤️ for curious minds
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
