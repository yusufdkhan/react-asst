import React from "react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#081221] to-[#03080f]">
      <div className="max-w-6xl mx-auto px-6 pt-24">
        <div className="text-center mb-16">
          <h2 className="text-white text-2xl font-semibold mb-3">
            GET IN TOUCH
          </h2>

          <p className="text-[#c1d1e8] max-w-xl mx-auto text-sm leading-relaxed">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Animi
            dolorem eaque et, reprehenderit culpa officiis minima blanditiis
            dignissimos magnam, temporibus veniam quasi velit suscipit
            necessitatibus hic dolorum porro recusandae sed!
          </p>
        </div>

       
        <div className="flex justify-center">
          <div className="bg-[#0e1a2b] w-full max-w-xl rounded-md p-6">
            <h3 className="text-white text-sm mb-6">Contact Form</h3>

            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-[#c1d1e8] text-xs mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  className="w-full h-10 bg-[#182c47] rounded px-3 text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-[#c1d1e8] text-xs mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  className="w-full h-10 bg-[#182c47] rounded px-3 text-white outline-none"
                />
              </div>
            </div>

            
            <div className="mb-6">
              <label className="block text-[#c1d1e8] text-xs mb-2">
                Message *
              </label>
              <textarea
                rows="4"
                className="w-full bg-[#182c47] rounded px-3 py-2 text-white outline-none resize-none"
              />
            </div>

           
            <div className="flex justify-end">
              <button className="bg-[#5692e8] text-white px-6 py-2 rounded text-sm">
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
