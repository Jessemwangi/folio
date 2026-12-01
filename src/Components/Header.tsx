import ThemeButton from "./ui/ThemeButton";

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm shadow-md">
      <div className="container mx-auto max-w-5xl px-4 py-4 flex justify-between items-center">
        <a
          href="#home"
          className="text-2xl font-bold text-gray-900 dark:text-white"
        >
          Jesse Mwangi
        </a>

        {/* Nav */}
        <div className="flex items-center gap-4 md:gap-6">
          <nav className="hidden md:flex space-x-6">
            <a
              href="#projects"
              className="text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            >
              Projects
            </a>
            <a
              href="#delivery"
              className="text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            >
              Process
            </a>
            <a
              href="#ai"
              className="text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            >
              AI
            </a>
            <a
              href="#about"
              className="text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            >
              About
            </a>
            <a
              href="#contact"
              className="text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            >
              Contact
            </a>
          </nav>
          <a
            href="/Jesse_Mwangi_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mr-14 min-[1120px]:mr-0 text-sm font-semibold border border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded-lg px-3 py-1.5 transition-colors"
          >
            CV
          </a>
          {/* Theme Toggle Button */}
          <ThemeButton />
        </div>
      </div>
    </header>
  );
};

export default Header;
