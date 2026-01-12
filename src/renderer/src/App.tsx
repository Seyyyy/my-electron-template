function App(): JSX.Element {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="text-4xl font-bold text-blue-500">
        Electron + Vite + React
      </h1>
      <p className="mt-4 text-lg">Powered by electron-vite & Tailwind CSS</p>
      <button className="mt-6 rounded bg-blue-600 px-4 py-2 hover:bg-blue-700 transition">
        Click me
      </button>
    </div>
  );
}

export default App;
