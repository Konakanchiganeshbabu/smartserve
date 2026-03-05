import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { servicesData } from "../../servicesData";
import { FaSearch } from "react-icons/fa";
import "./index.css";

const ServiceTypes = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState("");

  // Find selected category
  const category = servicesData.find(
    each => each.id === serviceId
  );

  if (!category) {
    return <p>Category not found</p>;
  }

  // Filter types using search
  const filteredTypes = category.types.filter(type =>
    type.name.toLowerCase().includes(searchInput.toLowerCase())
  );

  const isNoServices = filteredTypes.length === 0;

  return (
    <div className="types-container">

      {/* Header */}
      <div className="types-header">
        <button
          className="back-btn"
          onClick={() => navigate("/services")}
        >
          {"<"}
        </button>

        <h2 className="types-title">{category.name}</h2>
      </div>

      {/* Search Bar */}
      <div className="types-search">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search service type"
          value={searchInput}
          onChange={e => setSearchInput(e.target.value)}
        />
      </div>

      {/* Types Grid OR No Services View */}
      {isNoServices ? (
        <>
          {/* Desktop View */}
          <div className="no-services-desktop">
            <img
              src="https://support.profoto.com/assets/cdn/portal/images/no-results.png"
              alt="no services"
              className="no-services-img"
            />
            <h2 className="no-services-text">No Services Found</h2>
          </div>

          {/* Mobile View */}
          <div className="no-services-mobile">
            <img
              src="https://support.profoto.com/assets/cdn/portal/images/no-results.png"
              alt="no services"
              className="no-services-img"
            />
            <p className="no-services-text">No Services Found</p>
          </div>
        </>
      ) : (
        <ul className="types-grid">
          {filteredTypes.map(each => (
            <li
              key={each.id}
              className="type-card"
              onClick={() => navigate(`/services/providers/${each.name}`)}
            >
              <div className="icon-wrapper">
                <img src={each.icon} alt={each.name} />
              </div>
              <p>{each.name}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ServiceTypes;