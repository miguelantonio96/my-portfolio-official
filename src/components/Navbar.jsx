import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { motion } from "framer-motion";
import { usePortfolio } from "../hooks/usePortfolio";

const initialValue = [
  {
    name: "Home",
    path: "#home",
  },
  {
    name: "About",
    path: "#about",
  },
  {
    name: "Certifications",
    path: "#certifications",
  },
  {
    name: "Experiences",
    path: "#experiences",
  },
  {
    name: "Projects",
    path: "#projects",
  },
];

export const Navbar = () => {
  const {
    currentArticleTitle,
    handleNavToArticle,
    handleOpenMenu,
    handleCloseMenu,
    isMenuOpen,
  } = usePortfolio();

  const handleItemClick = (path) => {
    handleNavToArticle(path);
    handleCloseMenu();
  };

  const renderItems = () =>
    initialValue.map((item) => (
      <li
        key={item.name}
        className={`nav-bar-item ${
          item.name === currentArticleTitle ? "nav-bar-item-active" : ""
        }`}
        onClick={() => handleItemClick(item.path)}
      >
        <span>{item.name}</span>
      </li>
    ));

  return (
    <>
      {/* Desktop pill nav */}
      <motion.header
        className="nav-bar-container"
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 3 }}
      >
        <nav className="nav-bar-content">
          <ul className="nav-bar-items-list">{renderItems()}</ul>
        </nav>
      </motion.header>

      {/* Mobile burger button (rendered outside motion.header to keep position:fixed reliable) */}
      <button
        type="button"
        onClick={handleOpenMenu}
        className="menu-button"
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={isMenuOpen}
      >
        <span>
          {isMenuOpen ? (
            <CloseIcon sx={{ fontSize: 28 }} />
          ) : (
            <MenuIcon sx={{ fontSize: 30 }} />
          )}
        </span>
      </button>

      {/* Mobile backdrop */}
      {isMenuOpen && (
        <div
          className="nav-mobile-backdrop"
          onClick={handleCloseMenu}
          aria-hidden="true"
        />
      )}

      {/* Mobile drawer */}
      <aside
        className={`nav-mobile-drawer ${isMenuOpen ? "is-open" : ""}`}
        aria-hidden={!isMenuOpen}
      >
        <ul className="nav-mobile-items">{renderItems()}</ul>
      </aside>
    </>
  );
};
