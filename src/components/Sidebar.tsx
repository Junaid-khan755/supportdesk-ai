import type { Page } from "../types";

interface SidebarProps {
  activePage: Page;
  onSelect: (page: Page) => void;
}

const pages: Page[] = ["Dashboard", "Tickets", "Settings"];

function Sidebar({ activePage, onSelect }: SidebarProps) {
    
  return (
    <aside className="sidebar">
      <nav>
        {pages.map((page) => (
          <button
            key={page}
            className={page === activePage ? "nav-item active" : "nav-item"}
            onClick={() => onSelect(page)}
          >
            {page}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;