import { useNavigate } from 'react-router-dom';

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="text-center">
        <h1 className="text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
          404
        </h1>
        <h2 className="text-4xl font-bold text-white mt-4">Sahifa topilmadi</h2>
        <p className="text-gray-400 text-lg mt-2">Kechirasiz, axtargan sahifangiz topilmadi.</p>
        <button
          onClick={() => navigate('/')}
          className="mt-8 px-8 py-3 bg-gradient-to-r from-purple-500 to-purple-700 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
        >
          Bosh sahifaga qaytish
        </button>
      </div>
    </div>
  );
};
