import { ChevronRight } from 'lucide-react';

export default function AdFormats() {
  return (
    <section id="ad-formats" className="mb-20 scroll-mt-20 mx-36">
      <h2 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
        Rich and Diverse Ad Formats
      </h2>

      <p className="mb-12 text-xl">
        High-impact formats tailored to your demand
      </p>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="flex flex-col items-center">
          <div className="relative mb-4 h-[500px] w-[250px] overflow-hidden rounded-3xl border-8 border-black bg-white">
            <div className="absolute top-0 left-0 right-0 h-6 bg-black"></div>
            <div className="absolute top-6 left-0 right-0 h-12 bg-purple-700 flex items-center justify-center text-white font-bold">
              AD
            </div>
            <div className="mt-20 p-4">
              <div className="mb-4 h-40 bg-gray-300 flex items-center justify-center">
                <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center">
                  <ChevronRight className="h-6 w-6 text-gray-400" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="h-20 bg-gray-200 rounded"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
          <p className="text-lg font-medium">Banner Ad</p>
        </div>

        <div className="flex flex-col items-center">
          <div className="relative mb-4 h-[500px] w-[250px] overflow-hidden rounded-3xl border-8 border-black bg-white">
            <div className="absolute top-0 left-0 right-0 h-6 bg-black"></div>
            <div className="mt-8 p-4">
              <div className="mb-4 h-40 bg-purple-700 flex items-center justify-center">
                <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center">
                  <ChevronRight className="h-6 w-6 text-gray-400" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="h-20 bg-gray-200 rounded"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
          <p className="text-lg font-medium">Standard Video Ad</p>
        </div>

        <div className="flex flex-col items-center">
          <div className="relative mb-4 h-[500px] w-[250px] overflow-hidden rounded-3xl border-8 border-black bg-white">
            <div className="absolute top-0 left-0 right-0 h-6 bg-black"></div>
            <div className="mt-8 p-4">
              <div className="mb-4 h-40 bg-gray-300 flex items-center justify-center">
                <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center">
                  <ChevronRight className="h-6 w-6 text-gray-400" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="h-20 bg-gray-200 rounded"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
                <div className="relative h-20 bg-gray-200 rounded">
                  <div className="absolute inset-0 bg-purple-700 p-2">
                    <div className="text-white text-xs font-bold">AD</div>
                    <div className="mt-1 space-y-1">
                      <div className="h-1 bg-white rounded"></div>
                      <div className="h-1 bg-white rounded"></div>
                      <div className="h-1 bg-white rounded"></div>
                    </div>
                  </div>
                </div>
                <div className="h-20 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
          <p className="text-lg font-medium">Native Display Ad</p>
        </div>
      </div>
    </section>
  );
}
