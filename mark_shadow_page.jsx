export default function ComingSoon() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl md:text-6xl font-bold tracking-wide mb-4 animate-pulse">
        The Mark of Her Shadow
      </h1>
      <p className="text-lg md:text-xl text-gray-300 max-w-2xl text-center mb-8">
        An upcoming supernatural novel that weaves mystery, power, and the eternal bond
        between light and darkness. Step into Preeti’s world, where dreams turn into
        warnings and the past is never truly gone.
      </p>

      <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl shadow-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-2 text-center">Be the First to Know</h2>
        <p className="text-gray-400 text-sm text-center mb-4">
          Sign up to get exclusive updates and release announcements.
        </p>
        <form className="flex flex-col gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-3 rounded-xl bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            type="submit"
            className="bg-purple-600 hover:bg-purple-700 transition-colors py-3 rounded-xl font-semibold"
          >
            Notify Me
          </button>
        </form>
      </div>

      <p className="mt-8 text-sm text-gray-500">© 2025 Preeti Arora. All rights reserved.</p>
    </div>
  );
}
