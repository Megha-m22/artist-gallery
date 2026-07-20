export default function AdminPage() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-[#F8EFE6] p-10 rounded-xl shadow-lg">

        <h1 className="text-4xl font-bold text-center mb-8">
          Admin Login
        </h1>

        <form className="space-y-6">

          <div>
            <label className="block mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter email"
              className="w-full p-4 rounded-md border border-[#C8A98B] bg-white outline-none"
            />
          </div>

          <div>
            <label className="block mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              className="w-full p-4 rounded-md border border-[#C8A98B] bg-white outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#8B4513] text-white py-4 rounded-md hover:bg-[#6F3410] transition"
          >
            Login
          </button>

        </form>

      </div>

    </section>
  );
}