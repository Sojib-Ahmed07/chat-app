import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="bg-base-100">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-12">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left z-10">
            <div className="badge badge-outline badge-primary mb-4 py-3 px-4 font-semibold uppercase tracking-wider">
              v2.0 is now live
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
              Connect with your{" "}
              <span className="text-primary italic">tribe</span> instantly.
            </h1>
            <p className="text-lg opacity-80 mb-10 max-w-lg mx-auto lg:mx-0">
              A lightning-fast chatting experience designed for modern
              communities. Secure, encrypted, and absolutely free.
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <Link
                to="/chat"
                className="btn btn-primary btn-lg shadow-xl shadow-primary/20"
              >
                Start Chatting
              </Link>
              <button className="btn btn-ghost btn-lg gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Watch Demo
              </button>
            </div>
          </div>

          {/* Decorative Visual (Mock Chat UI) */}
          <div className="flex-1 w-full max-w-2xl">
            <div className="mockup-window border border-base-300 bg-base-200 shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="flex flex-col gap-4 p-6 bg-base-100 min-h-[300px]">
                <div className="chat chat-start">
                  <div className="chat-bubble chat-bubble-primary">
                    Hey! How's the new site coming along?
                  </div>
                </div>
                <div className="chat chat-end">
                  <div className="chat-bubble">
                    It's going great! Using React and Tailwind now. 🚀
                  </div>
                </div>
                <div className="chat chat-start">
                  <div className="chat-bubble chat-bubble-primary">
                    The UI looks incredibly clean. Love the glassmorphism!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-base-200 py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-4xl font-bold mb-16 italic">
            Built for the future of chat
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="card bg-base-100 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <h3 className="card-title">End-to-End Encryption</h3>
                <p className="opacity-70 text-sm">
                  Your messages are yours alone. We never store unencrypted data
                  on our servers.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="card bg-base-100 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-secondary/10 text-secondary flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="card-title">Lightning Speed</h3>
                <p className="opacity-70 text-sm">
                  Powered by WebSockets for sub-millisecond message delivery
                  across the globe.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="card bg-base-100 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
              <div className="card-body items-center text-center">
                <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <h3 className="card-title">Rich Communities</h3>
                <p className="opacity-70 text-sm">
                  Create unlimited rooms, threads, and polls to keep your
                  community engaged.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
