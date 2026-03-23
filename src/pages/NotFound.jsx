import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';

export default function NotFound() {
  const { lang } = useLang();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center">
      <h1 className="font-headline text-8xl md:text-[12rem] font-black text-[#FFCC00] leading-none mb-6">404</h1>
      <p className="font-body text-neutral-400 text-lg md:text-xl mb-8 max-w-md">
        {lang === 'ar'
          ? 'الصفحة التي تبحث عنها غير موجودة'
          : 'The page you are looking for does not exist'}
      </p>
      <Link
        to="/"
        className="bg-[#FFCC00] text-black px-10 py-4 font-headline font-bold tracking-widest uppercase text-sm hover:bg-yellow-400 transition-colors"
      >
        {lang === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}
      </Link>
    </div>
  );
}
