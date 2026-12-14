import { useState } from "react";

interface headerProps{
  handleSearchBtn: (searchData: string, selectedStatus: string) => void;
}

function Header({ handleSearchBtn }: headerProps) {
  const [searchData, setSearchData] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchData(e.target.value)
  }

  const handleSearch = (e: React.SyntheticEvent<HTMLFormElement>) =>{
    e.preventDefault();
    handleSearchBtn(searchData, selectedStatus);
  }

  return (
    <header className="header">
      <h1>SupportDesk AI</h1>
      
      <form className="header-controls" onSubmit={handleSearch}>
    <input
      id="searchInput"
      type="search"
      placeholder="Search tickets..."
      value={searchData}
      onChange={handleChange}
    />

    <button className="search-btn" type="submit">
      Search
    </button>

    <select
      className="status-select"
      value={selectedStatus}
      onChange={(e) => setSelectedStatus(e.target.value)}
    >
      <option value="">All statuses</option>
      <option value="Open">Open</option>
      <option value="In Progress">In Progress</option>
      <option value="Resolved">Resolved</option>
    </select>
         
      </form>
     
    </header>
  );
}

export default Header;