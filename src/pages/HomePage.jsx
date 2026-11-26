import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import VendorCard from '../components/VendorCard';
import MenuList from '../components/MenuList';
import { Loading, ErrorMessage } from '../components/Status';
import { useVendors } from '../hooks/useVendors';
import { useVendor } from '../hooks/useVendor';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useAuth } from '../hooks/useAuth';

function VendorMenuSection({ primaryVendor, sortOrder, onSortChange }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get('cat') || 'All';

  // Di sini primaryVendor.id dijamin sentiasa wujud (bukan undefined)
  const { menu = [], loading: menuLoading } = useVendor(primaryVendor.id);

  const categories = [
    'All',
    ...new Set(menu.map((item) => item.category)),
  ];

  const filteredMenu =
    selectedCategory === 'All'
      ? menu
      : menu.filter((item) => item.category === selectedCategory);

  const sortedMenu = [...filteredMenu].sort((a, b) => {
    if (sortOrder === 'price-low') return a.price - b.price;
    if (sortOrder === 'price-high') return b.price - a.price;
    if (sortOrder === 'popularity') return (b.popular ? 1 : 0) - (a.popular ? 1 : 0);
    return 0;
  });

  const items = sortedMenu.map((item) => ({
    ...item,
    vendorName: primaryVendor.name,
  }));

  const handleCategorySelect = (category) => {
    const nextParams = new URLSearchParams(searchParams);
    if (category === 'All') {
      nextParams.delete('cat');
    } else {
      nextParams.set('cat', category);
    }
    setSearchParams(nextParams);
  };

  return (
    <section>
      <div className="menu-header">
        <h2>Menu: {primaryVendor.name}</h2>

        {/* Dropdown Sorting */}
        <div className="sort-container">
          <label htmlFor="sort">Sort by:</label>
          <select
            id="sort"
            className="sort-select"
            value={sortOrder}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="popularity">Popularity</option>
          </select>
        </div>
      </div>

      <div className="category-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => handleCategorySelect(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {menuLoading ? <Loading /> : <MenuList items={items} />}
    </section>
  );
}

function HomePage() {
  const { vendors, loading, error, reload } = useVendors();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Simpan pilihan sort mengikut user.uid apabila log masuk
  const [savedSort, setSavedSort] = useLocalStorage(
    user ? `ce-sort-${user.uid}` : 'ce-sort-temp',
    'default'
  );
  // State sementara untuk guest (tidak disimpan jika refresh/logout)
  const [guestSort, setGuestSort] = useState('default');

  const sortOrder = user ? savedSort : guestSort;

  const handleSortChange = (newSort) => {
    if (user) {
      setSavedSort(newSort);
    } else {
      setGuestSort(newSort);
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;
  if (!vendors || vendors.length === 0) return <p>No vendors available.</p>;

  const primaryVendor = vendors[0];

  return (
    <div>
      <section className="section-vendor">
        <h2>Today's vendors</h2>
        <div className="grid">
          {vendors.map((v) => (
            <VendorCard
              key={v.id}
              vendor={v}
              isSelected={v.id === primaryVendor.id}
              onSelect={(id) => navigate(`/vendor/${id}`)}
            />
          ))}
        </div>
      </section>

      <VendorMenuSection
        primaryVendor={primaryVendor}
        sortOrder={sortOrder}
        onSortChange={handleSortChange}
      />
    </div>
  );
}

export default HomePage;