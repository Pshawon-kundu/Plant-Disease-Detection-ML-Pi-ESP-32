import React, { useState, useEffect } from "react";
import {
  Play,
  X,
  Leaf,
  CheckCircle,
  Activity,
  ArrowRight,
  Zap,
  Brain,
  Shield,
  TrendingUp,
  MapPin,
  Users,
  Award,
  Camera,
  Database,
  Cloud,
  Radio,
  Monitor,
  Cpu,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStatus, setActiveStatus] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  const statusItems = [
    { icon: Activity, text: "Real-time Detection", color: "text-blue-500" },
    { icon: Leaf, text: "AI-Powered Analysis", color: "text-green-500" },
    { icon: CheckCircle, text: "99% Accuracy", color: "text-emerald-500" },
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setActiveStatus((prev) => (prev + 1) % statusItems.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-emerald-900 overflow-hidden">
      {/* --- Modal --- */}
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/80 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl p-6 relative w-[90%] md:w-[700px]">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500 transition-colors"
            >
              <X size={24} />
            </button>

            {/* YouTube Video */}
            <div className="aspect-video rounded-xl overflow-hidden">
              <iframe
                className="w-full h-full rounded-xl"
                src="https://www.youtube.com/embed/EMUizAu0flA?si=6nxFZn-GLdaA8_35"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>

            {/* Caption (Optional) */}
            <h3 className="text-lg font-semibold text-gray-700 mt-4 text-center">
              🌿 PlantSense Demo — Detect. Protect. Grow.
            </h3>
          </div>
        </div>
      )}

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-40 -left-40 w-96 h-96 bg-green-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-20 right-0 w-96 h-96 bg-emerald-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-20 left-1/3 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
        {/* Top Section - Centered */}
        <div className="text-center mb-20">
          <div
            className={`transform transition-all duration-1000 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-green-500/20 border border-green-400/50 rounded-full px-5 py-2 mb-6 backdrop-blur-sm hover:bg-green-500/30 transition-all">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-300 text-sm font-semibold">
                🚀 Next-Gen Plant Intelligence
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-tight">
              Plant
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-400 to-cyan-400">
                {" "}
                Sense
              </span>
            </h1>

            {/* Tagline */}
            <p className="text-xl md:text-2xl text-green-300 font-semibold mb-8 max-w-2xl mx-auto">
              Detect • Protect • Grow
            </p>

            {/* Description */}
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
              Experience the future of plant care with our AI-powered disease
              detection system. Get instant insights, real-time monitoring, and
              actionable recommendations for healthier plants.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <NavLink
                to="/dashboard"
                className="group relative px-10 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden border border-green-300/30 flex items-center justify-center space-x-2"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="relative flex items-center justify-center space-x-2">
                  <span>Start Free Trial</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </NavLink>

              <button
                onClick={openModal}
                className="group px-10 py-4 bg-white/10 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-white/30 hover:border-green-400/50 hover:bg-white/20 backdrop-blur-sm"
              >
                <span className="flex items-center justify-center space-x-2">
                  <Play className="w-5 h-5 text-green-400 group-hover:scale-110 transition-transform" />
                  <span>Watch Demo</span>
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section - Three Column Stats */}
        <div
          className={`transform transition-all duration-1000 delay-300 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Stat 1 */}
            <div className="group bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-8 border border-white/10 hover:border-green-400/50 transition-all backdrop-blur-md hover:bg-gradient-to-br hover:from-white/15 hover:to-white/10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-5xl font-black text-green-400">99%</span>
                <CheckCircle className="w-8 h-8 text-green-400 opacity-50" />
              </div>
              <p className="text-white font-semibold text-lg">Accuracy</p>
              <p className="text-gray-400 text-sm mt-2">
                Industry-leading detection precision
              </p>
            </div>

            {/* Stat 2 */}
            <div className="group bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-8 border border-white/10 hover:border-green-400/50 transition-all backdrop-blur-md hover:bg-gradient-to-br hover:from-white/15 hover:to-white/10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-5xl font-black text-green-400">
                  &lt;2s
                </span>
                <Zap className="w-8 h-8 text-green-400 opacity-50" />
              </div>
              <p className="text-white font-semibold text-lg">Detection</p>
              <p className="text-gray-400 text-sm mt-2">
                Lightning-fast analysis results
              </p>
            </div>

            {/* Stat 3 */}
            <div className="group bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-8 border border-white/10 hover:border-green-400/50 transition-all backdrop-blur-md hover:bg-gradient-to-br hover:from-white/15 hover:to-white/10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-5xl font-black text-green-400">24/7</span>
                <Activity className="w-8 h-8 text-green-400 opacity-50" />
              </div>
              <p className="text-white font-semibold text-lg">Monitoring</p>
              <p className="text-gray-400 text-sm mt-2">
                Round-the-clock plant protection
              </p>
            </div>
          </div>

          {/* Hero Visual - Centered */}
          <div className="relative max-w-3xl mx-auto">
            <div className="relative bg-gradient-to-br from-green-500/20 to-emerald-600/20 rounded-3xl shadow-2xl p-8 border border-green-400/30 backdrop-blur-md hover:border-green-400/50 transition-all">
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 shadow-inner flex items-center justify-center min-h-96">
                {/* Custom Plant SVG - Enhanced */}
                <svg
                  className="w-full h-full max-w-sm animate-float drop-shadow-2xl"
                  viewBox="0 0 200 300"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Pot */}
                  <path
                    d="M60 220 L70 280 L130 280 L140 220 Z"
                    fill="#D4A574"
                    stroke="#8B7355"
                    strokeWidth="2"
                  />
                  <ellipse
                    cx="100"
                    cy="220"
                    rx="40"
                    ry="10"
                    fill="#C9965B"
                    stroke="#8B7355"
                    strokeWidth="2"
                  />

                  {/* Soil */}
                  <ellipse
                    cx="100"
                    cy="225"
                    rx="38"
                    ry="8"
                    fill="#8B7355"
                    opacity="0.6"
                  />

                  {/* Main Stem */}
                  <path
                    d="M100 225 Q98 180 100 130 Q102 80 100 40"
                    stroke="#2D5016"
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                  />

                  {/* Left Leaf Group */}
                  <g className="animate-pulse" style={{ animationDelay: "0s" }}>
                    <ellipse
                      cx="60"
                      cy="100"
                      rx="25"
                      ry="45"
                      fill="#22C55E"
                      stroke="#16A34A"
                      strokeWidth="1.5"
                      transform="rotate(-35 60 100)"
                    />
                    <path
                      d="M60 65 Q65 85 60 125"
                      stroke="#16A34A"
                      strokeWidth="1"
                      fill="none"
                      opacity="0.6"
                    />
                  </g>

                  {/* Center-Left Leaf */}
                  <g
                    className="animate-pulse"
                    style={{ animationDelay: "0.2s" }}
                  >
                    <ellipse
                      cx="75"
                      cy="70"
                      rx="28"
                      ry="50"
                      fill="#10B981"
                      stroke="#059669"
                      strokeWidth="1.5"
                      transform="rotate(-50 75 70)"
                    />
                    <path
                      d="M75 25 Q78 50 75 95"
                      stroke="#059669"
                      strokeWidth="1"
                      fill="none"
                      opacity="0.6"
                    />
                  </g>

                  {/* Top Center Leaf */}
                  <g
                    className="animate-pulse"
                    style={{ animationDelay: "0.4s" }}
                  >
                    <ellipse
                      cx="100"
                      cy="30"
                      rx="30"
                      ry="55"
                      fill="#34D399"
                      stroke="#10B981"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M100 0 L100 60"
                      stroke="#10B981"
                      strokeWidth="1"
                      fill="none"
                      opacity="0.6"
                    />
                  </g>

                  {/* Center-Right Leaf */}
                  <g
                    className="animate-pulse"
                    style={{ animationDelay: "0.6s" }}
                  >
                    <ellipse
                      cx="125"
                      cy="70"
                      rx="28"
                      ry="50"
                      fill="#10B981"
                      stroke="#059669"
                      strokeWidth="1.5"
                      transform="rotate(50 125 70)"
                    />
                    <path
                      d="M125 25 Q122 50 125 95"
                      stroke="#059669"
                      strokeWidth="1"
                      fill="none"
                      opacity="0.6"
                    />
                  </g>

                  {/* Right Leaf Group */}
                  <g
                    className="animate-pulse"
                    style={{ animationDelay: "0.8s" }}
                  >
                    <ellipse
                      cx="140"
                      cy="100"
                      rx="25"
                      ry="45"
                      fill="#22C55E"
                      stroke="#16A34A"
                      strokeWidth="1.5"
                      transform="rotate(35 140 100)"
                    />
                    <path
                      d="M140 65 Q135 85 140 125"
                      stroke="#16A34A"
                      strokeWidth="1"
                      fill="none"
                      opacity="0.6"
                    />
                  </g>
                </svg>
              </div>

              {/* Status Card - Top Right */}
              <div className="absolute -top-6 -right-6 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl shadow-2xl p-5 animate-float animation-delay-1000 border-2 border-green-300 hover:shadow-2xl transition-all duration-300 hover:scale-110">
                <div className="flex items-center space-x-3">
                  <div className="bg-white/20 p-3 rounded-lg backdrop-blur-sm">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">
                      ✓ Healthy
                    </div>
                    <div className="text-xs text-green-100 font-medium">
                      Last scan: 2m ago
                    </div>
                  </div>
                </div>
              </div>

              {/* Processing Card - Bottom Left */}
              <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl shadow-2xl p-5 animate-float animation-delay-2000 border-2 border-cyan-300 hover:shadow-2xl transition-all duration-300 hover:scale-110">
                <div className="flex items-center space-x-3">
                  <div className="bg-white/20 p-3 rounded-lg backdrop-blur-sm">
                    <Activity className="w-6 h-6 text-white animate-pulse" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">
                      🔍 Scanning...
                    </div>
                    <div className="text-xs text-blue-100 font-medium">
                      AI Processing
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Features Section */}
        <div
          className={`transform transition-all duration-1000 delay-500 mt-24 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Powerful Features That{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400">
                Drive Results
              </span>
            </h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              Advanced IoT hardware combined with cutting-edge AI technology for
              comprehensive plant health monitoring
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Camera,
                title: "Smart Image Capture",
                desc: "ESP32-CAM with high-quality leaf imaging",
                color: "from-blue-500 to-blue-600",
              },
              {
                icon: Brain,
                title: "AI-Powered Detection",
                desc: "ResNet50 TFLite model for real-time analysis",
                color: "from-purple-500 to-purple-600",
              },
              {
                icon: Cloud,
                title: "Cloud Storage",
                desc: "MongoDB automatic data sync via Node.js",
                color: "from-cyan-500 to-cyan-600",
              },
              {
                icon: Database,
                title: "History Tracking",
                desc: "Complete detection results in your dashboard",
                color: "from-indigo-500 to-indigo-600",
              },
              {
                icon: Zap,
                title: "Visual Feedback",
                desc: "LED indicators for instant status updates",
                color: "from-yellow-500 to-yellow-600",
              },
              {
                icon: Monitor,
                title: "LCD Display",
                desc: "Real-time system status on device screen",
                color: "from-green-500 to-green-600",
              },
              {
                icon: Radio,
                title: "Wireless Transfer",
                desc: "Instant image transmission between devices",
                color: "from-pink-500 to-pink-600",
              },
              {
                icon: Shield,
                title: "Enterprise Grade",
                desc: "99% accuracy with secure processing",
                color: "from-red-500 to-red-600",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="group bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-6 border border-white/10 hover:border-green-400/50 transition-all backdrop-blur-md hover:bg-gradient-to-br hover:from-white/15 hover:to-white/10 hover:shadow-xl"
              >
                <div
                  className={`inline-block p-3 rounded-lg bg-gradient-to-r ${feature.color} mb-4 group-hover:scale-110 transition-transform`}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-white mb-2 group-hover:text-green-300 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works Preview */}
        <div
          className={`transform transition-all duration-1000 delay-700 mt-24 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              How{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400">
                Plant Sense
              </span>{" "}
              Works
            </h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              Complete process from button press to cloud dashboard in under 2
              seconds
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {[
              { num: "01", title: "Button Pressed", icon: "🔘" },
              { num: "02", title: "Image Capture", icon: "📸" },
              { num: "03", title: "AI Processing", icon: "🧠" },
              { num: "04", title: "Cloud Upload", icon: "☁️" },
              { num: "05", title: "LED Feedback", icon: "💡" },
              { num: "06", title: "DB Storage", icon: "💾" },
              { num: "07", title: "Result Display", icon: "✅" },
              { num: "08", title: "Dashboard Sync", icon: "📊" },
            ].map((step, idx) => (
              <div
                key={idx}
                className="group relative bg-gradient-to-br from-white/10 to-white/5 rounded-xl p-4 border border-white/10 hover:border-green-400/50 transition-all backdrop-blur-md text-center hover:shadow-lg"
              >
                <div className="text-3xl mb-2">{step.icon}</div>
                <div className="text-green-400 font-bold text-lg mb-1">
                  {step.num}
                </div>
                <p className="text-white text-sm font-semibold group-hover:text-green-300 transition-colors">
                  {step.title}
                </p>

                {idx < 7 && (
                  <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 text-green-400 group-hover:text-green-300 transition-colors">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl p-8 border border-green-400/30 backdrop-blur-md">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Complete Automation
                </h3>
                <p className="text-gray-300">
                  From IoT hardware to web dashboard - every step is optimized
                  for speed and accuracy
                </p>
              </div>
              <div className="flex gap-4">
                <div className="bg-white/10 rounded-lg p-4 border border-white/20 text-center hover:border-green-400/50 transition-all">
                  <div className="text-2xl font-bold text-green-400">
                    &lt;2s
                  </div>
                  <div className="text-xs text-gray-400">Detection</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4 border border-white/20 text-center hover:border-green-400/50 transition-all">
                  <div className="text-2xl font-bold text-green-400">99%</div>
                  <div className="text-xs text-gray-400">Accuracy</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4 border border-white/20 text-center hover:border-green-400/50 transition-all">
                  <div className="text-2xl font-bold text-green-400">8</div>
                  <div className="text-xs text-gray-400">Components</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animation-delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </section>
  );
};

export default Hero;
