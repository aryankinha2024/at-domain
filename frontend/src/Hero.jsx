import React from "react";

export default function CreativeStudioHero() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        {/* Available badge */}
        <div className="flex justify-center mb-8">
          <span className="inline-block bg-yellow-200 text-gray-800 text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full">
            Hello!!!
          </span>
        </div>

        {/* Main heading */}
        <h1 className="text-center mb-8">
          <span className="block text-7xl md:text-8xl lg:text-9xl font-black text-gray-900 leading-none">
            Nice to
          </span>
          <span className="block text-7xl md:text-8xl lg:text-9xl font-black text-gray-900 leading-none">
            know YOU
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-center text-gray-600 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
          Funny how one presence can change the whole mood. Even when nothing
          else is different.
        </p>

        {/* CTA buttons */}
        {/* <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            Start a Project
          </button>
          <button className="bg-white hover:bg-gray-50 text-gray-900 font-bold px-8 py-4 rounded-full border-2 border-gray-200 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1">
            View Portfolio
          </button>
        </div> */}
      </div>
    </div>
  );
}
