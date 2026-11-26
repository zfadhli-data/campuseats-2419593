import React, { useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router';
import VendorCard from '../components/VendorCard';
import MenuList from '../components/MenuList';
import { Loading, ErrorMessage } from '../components/Status';
import { useVendors } from '../hooks/useVendors';
import { useVendor } from '../hooks/useVendor';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useAuth } from '../hooks/useAuth';

function VendorPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { vendors, loading: vendorsLoading, error: vendorsError, reload } = useVendors();
    const { vendor, menu = [], loading, error } = useVendor(id);
    const { user } = useAuth();

    const [searchParams, setSearchParams] = useSearchParams();
    const selectedCategory = searchParams.get('cat') || 'All';

    const [savedSort, setSavedSort] = useLocalStorage(
        user ? `ce-sort-${user.uid}` : 'ce-sort-temp',
        'default'
    );
    const [guestSort, setGuestSort] = useState('default');
    const sortOrder = user ? savedSort : guestSort;

    const handleSortChange = (newSort) => {
        if (user) {
            setSavedSort(newSort);
        } else {
            setGuestSort(newSort);
        }
    };

    if (vendorsLoading || loading) return <Loading />;
    if (vendorsError) return <ErrorMessage message={vendorsError} onRetry={reload} />;
    if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;
    if (!vendor) return <p>Vendor not found. <Link to="/">Back to vendors</Link></p>;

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
        vendorName: vendor.name,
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
        <div>
            <section className="section-vendor">
                <h2>Today's vendors</h2>
                <div className="grid">
                    {vendors.map((v) => (
                        <VendorCard
                            key={v.id}
                            vendor={v}
                            isSelected={v.id === vendor.id}
                            onSelect={(selectedId) => navigate(`/vendor/${selectedId}`)}
                        />
                    ))}
                </div>
            </section>

            <section>
                <div className="menu-header">
                    <h2>Menu: {vendor.name}</h2>

                    <div className="sort-container">
                        <label htmlFor="sort">Sort by:</label>
                        <select
                            id="sort"
                            className="sort-select"
                            value={sortOrder}
                            onChange={(e) => handleSortChange(e.target.value)}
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

                <MenuList items={items} />
            </section>
        </div>
    );
}

export default VendorPage;