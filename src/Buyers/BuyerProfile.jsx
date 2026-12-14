
import { useEffect, useMemo, useState } from "react";
import api from "../utils/AxiosConfig";
import {
    UserRound, Mail, Phone, Building2, BriefcaseBusiness, MapPin,
    Home, MapPinned, Plus, Pencil, Trash2, Check, CheckCircle2,
    ShieldCheck, Save, X, Navigation, LocateFixed, Store, Sparkles,
    ChevronRight, House, Building, Map, Leaf, AtSign
} from "lucide-react";
import "../Styles/Buyers/BuyerProfile.css";

const emptyProfile = {
    fullName: "", email: "", phone: "", alternatePhone: "",
    businessName: "", businessType: "", addresses: []
};

const emptyAddress = {
    id: "", addressType: "Home", fullName: "", phone: "",
    alternatePhone: "", houseNo: "", street: "", landmark: "",
    city: "", state: "", pincode: "", country: "India", isDefault: false
};

const normalizeAddress = (address, index = 0) => {
    const safeAddress = address && typeof address === "object" ? address : {};

    return {
        ...emptyAddress,
        ...safeAddress,
        id: safeAddress.id || `address-${Date.now()}-${index}`,
        addressType: safeAddress.addressType || "Home",
        fullName: safeAddress.fullName || "",
        phone: safeAddress.phone || "",
        alternatePhone: safeAddress.alternatePhone || "",
        houseNo: safeAddress.houseNo || "",
        street: safeAddress.street || "",
        landmark: safeAddress.landmark || "",
        city: safeAddress.city || "",
        state: safeAddress.state || "",
        pincode: safeAddress.pincode || "",
        country: safeAddress.country || "India",
        isDefault: Boolean(safeAddress.isDefault)
    };
};

const normalizeProfile = (savedData) => {
    const safeData = savedData && typeof savedData === "object" ? savedData : {};

    const addresses = Array.isArray(safeData.addresses)
        ? safeData.addresses.map((address, index) =>
            normalizeAddress(address, index)
        )
        : [];

    if (addresses.length && !addresses.some((address) => address.isDefault)) {
        addresses[0].isDefault = true;
    }

    return {
        ...emptyProfile,
        ...safeData,
        fullName: safeData.fullName || "",
        email: safeData.email || "",
        phone: safeData.phone || "",
        alternatePhone: safeData.alternatePhone || "",
        businessName: safeData.businessName || "",
        businessType: safeData.businessType || "",
        addresses
    };
};

const addressIcon = (type) => {
    const normalizedType = String(type || "Home").toLowerCase();

    if (normalizedType === "office") return Building;
    if (normalizedType === "farm") return Store;

    return House;
};

function BuyerProfile() {
    const [profile, setProfile] = useState(emptyProfile);
    const [activeSection, setActiveSection] = useState("personal");
    const [isEditingAddress, setIsEditingAddress] = useState(false);
    const [editingAddressId, setEditingAddressId] = useState(null);
    const [addressForm, setAddressForm] = useState(emptyAddress);
    const [savedMessage, setSavedMessage] = useState("");
    const [addressMessage, setAddressMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    // Always use the buyer token for buyer profile APIs.
    const getBuyerConfig = () => {
        const buyerToken = localStorage.getItem("buyerToken");

        return {
            headers: {
                Authorization: `Bearer ${buyerToken}`
            }
        };
    };

    // GET BUYER PROFILE
    useEffect(() => {
        const GetBuyerProfile = async () => {
            try {
                setLoading(true);
                setErrorMessage("");

                const response = await api.get(
                    "/buyers/profile",
                    getBuyerConfig()
                );

                if (response.data.success) {
                    const normalized = normalizeProfile(response.data.data);
                    setProfile(normalized);
                }
            } catch (error) {
                console.log("Get Buyer Profile Error:", error);

                setErrorMessage(
                    error.response?.data?.message ||
                    "Unable to load your profile."
                );
            } finally {
                setLoading(false);
            }
        };

        GetBuyerProfile();
    }, []);

    useEffect(() => {
        if (window.AOS) window.AOS.refreshHard();
    }, [activeSection, isEditingAddress, profile.addresses.length]);

    const profileCompletionPercent = useMemo(() => {
        const completedItems = [
            Boolean(profile.fullName.trim()),
            Boolean(profile.email.trim()),
            Boolean(profile.phone.trim()),
            Boolean(profile.businessName.trim()),
            Boolean(profile.businessType.trim()),
            profile.addresses.length > 0
        ].filter(Boolean).length;

        return Math.round((completedItems / 6) * 100);
    }, [profile]);

    const profileCompletionText = profileCompletionPercent === 100
        ? "Your profile is complete"
        : "Complete your profile details";

    const updateProfileField = (field, value) => {
        setProfile((prev) => ({
            ...prev,
            [field]: value
        }));

        setSavedMessage("");
        setErrorMessage("");
    };

    // PUT BUYER PROFILE
    const handleProfileSave = async (event) => {
        event?.preventDefault();

        try {
            setSaving(true);
            setSavedMessage("");
            setErrorMessage("");

            const updateData = {
                fullName: profile.fullName,
                phone: profile.phone,
                alternatePhone: profile.alternatePhone,
                businessName: profile.businessName,
                businessType: profile.businessType,
                addresses: profile.addresses
            };

            const response = await api.put(
                "/buyers/profile",
                updateData,
                getBuyerConfig()
            );

            if (response.data.success) {
                setSavedMessage("Your profile details have been saved.");
            }
        } catch (error) {
            console.log("Update Buyer Profile Error:", error);

            setErrorMessage(
                error.response?.data?.message ||
                "Unable to save your profile."
            );
        } finally {
            setSaving(false);
        }
    };

    const openAddAddress = () => {
        setEditingAddressId(null);

        setAddressForm({
            ...emptyAddress,
            id: `address-${Date.now()}`,
            fullName: profile.fullName,
            phone: profile.phone,
            isDefault: profile.addresses.length === 0
        });

        setIsEditingAddress(true);
        setAddressMessage("");
        setErrorMessage("");
    };

    const openEditAddress = (address) => {
        setEditingAddressId(address.id);
        setAddressForm(normalizeAddress(address));
        setIsEditingAddress(true);
        setAddressMessage("");
        setErrorMessage("");
    };

    const closeAddressForm = () => {
        setIsEditingAddress(false);
        setEditingAddressId(null);
        setAddressForm(emptyAddress);
    };

    const updateAddressField = (field, value) => {
        setAddressForm((prev) => ({
            ...prev,
            [field]: value
        }));
    };

    // ADD / EDIT ADDRESS
    const handleAddressSave = async (event) => {
        event.preventDefault();

        try {
            setSaving(true);
            setAddressMessage("");
            setErrorMessage("");

            const normalizedAddress = normalizeAddress(addressForm);
            const isFirstAddress = profile.addresses.length === 0;
            const shouldBeDefault = normalizedAddress.isDefault || isFirstAddress;

            const updatedAddresses = profile.addresses.map((address) => ({
                ...address,
                isDefault: shouldBeDefault ? false : address.isDefault
            }));

            const existingIndex = updatedAddresses.findIndex(
                (address) => address.id === normalizedAddress.id
            );

            if (existingIndex >= 0) {
                updatedAddresses[existingIndex] = {
                    ...normalizedAddress,
                    isDefault: shouldBeDefault
                };
            } else {
                updatedAddresses.push({
                    ...normalizedAddress,
                    isDefault: shouldBeDefault
                });
            }

            if (
                !updatedAddresses.some((address) => address.isDefault) &&
                updatedAddresses.length
            ) {
                updatedAddresses[0].isDefault = true;
            }

            const updatedProfile = normalizeProfile({
                ...profile,
                addresses: updatedAddresses
            });

            const response = await api.put(
                "/buyers/profile",
                { addresses: updatedProfile.addresses },
                getBuyerConfig()
            );

            if (response.data.success) {
                setProfile(updatedProfile);
                setIsEditingAddress(false);
                setEditingAddressId(null);
                setAddressForm(emptyAddress);
                setAddressMessage("Address saved successfully.");
            }
        } catch (error) {
            console.log("Save Buyer Address Error:", error);

            setErrorMessage(
                error.response?.data?.message ||
                "Unable to save address."
            );
        } finally {
            setSaving(false);
        }
    };

    // SET DEFAULT ADDRESS
    const handleSetDefault = async (addressId) => {
        try {
            setSaving(true);
            setAddressMessage("");
            setErrorMessage("");

            const updatedProfile = normalizeProfile({
                ...profile,
                addresses: profile.addresses.map((address) => ({
                    ...address,
                    isDefault: address.id === addressId
                }))
            });

            const response = await api.put(
                "/buyers/profile",
                { addresses: updatedProfile.addresses },
                getBuyerConfig()
            );

            if (response.data.success) {
                setProfile(updatedProfile);
                setAddressMessage("Default address updated.");
            }
        } catch (error) {
            console.log("Set Default Address Error:", error);

            setErrorMessage(
                error.response?.data?.message ||
                "Unable to update default address."
            );
        } finally {
            setSaving(false);
        }
    };

    // DELETE ADDRESS
    const handleDeleteAddress = async (addressId) => {
        try {
            setSaving(true);
            setAddressMessage("");
            setErrorMessage("");

            const remainingAddresses = profile.addresses.filter(
                (address) => address.id !== addressId
            );

            if (
                remainingAddresses.length &&
                !remainingAddresses.some((address) => address.isDefault)
            ) {
                remainingAddresses[0].isDefault = true;
            }

            const updatedProfile = normalizeProfile({
                ...profile,
                addresses: remainingAddresses
            });

            const response = await api.put(
                "/buyers/profile",
                { addresses: updatedProfile.addresses },
                getBuyerConfig()
            );

            if (response.data.success) {
                setProfile(updatedProfile);

                if (editingAddressId === addressId) {
                    closeAddressForm();
                }

                setAddressMessage("Address removed.");
            }
        } catch (error) {
            console.log("Delete Buyer Address Error:", error);

            setErrorMessage(
                error.response?.data?.message ||
                "Unable to delete address."
            );
        } finally {
            setSaving(false);
        }
    };

    const scrollToSection = (section) => {
        setActiveSection(section);

        document.getElementById(`profile-${section}`)?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    };

    const getAddressText = (address) =>
        [
            address.houseNo,
            address.street,
            address.landmark,
            address.city,
            address.state,
            address.pincode,
            address.country
        ].filter(Boolean).join(", ");

    if (loading) {
        return (
            <main className="buyer-profile-page">
                <div className="buyer-profile-container">
                    <p>Loading your profile...</p>
                </div>
            </main>
        );
    }

    return (
        <main className="buyer-profile-page">
            <div className="buyer-profile-container">
                <div className="buyer-profile-breadcrumb">
                    <span>Home</span>
                    <ChevronRight size={13} />
                    <strong>Your Profile</strong>
                </div>

                <section className="buyer-profile-header" data-aos="fade-up">
                    <div className="buyer-profile-header-main">
                        <div className="buyer-profile-header-topline">
                            <span className="buyer-profile-header-mark" />
                            <span>BUYER ACCOUNT</span>
                        </div>

                        <h1>Welcome to <em>Your Profile</em></h1>
                        <p>Manage your account details in one place.</p>
                    </div>

                    <div className="buyer-profile-header-panel">
                        <div className="buyer-profile-avatar">
                            <UserRound size={25} />
                        </div>

                        <div className="buyer-profile-header-user">
                            <span className="buyer-profile-member-tag">
                                <CheckCircle2 size={12} /> BUYER
                            </span>

                            <h2>{profile.fullName || "Your Name"}</h2>

                            <span className="buyer-profile-header-email">
                                {profile.email || "Add your email address"}
                            </span>
                        </div>
                    </div>

                    <div className="buyer-profile-header-bottom-line" />
                </section>

                {errorMessage && (
                    <div className="buyer-profile-address-message">
                        {errorMessage}
                    </div>
                )}

                <section className="buyer-profile-completion" data-aos="fade-up" data-aos-delay="100">
                    <div className="buyer-profile-completion-top">
                        <div>
                            <span className="buyer-profile-completion-label">PROFILE COMPLETION</span>
                            <h2>{profileCompletionText}</h2>
                        </div>

                        <strong className="buyer-profile-completion-percent">
                            {profileCompletionPercent}%
                        </strong>
                    </div>

                    <div
                        className="buyer-profile-progress-track"
                        role="progressbar"
                        aria-valuenow={profileCompletionPercent}
                        aria-valuemin="0"
                        aria-valuemax="100"
                        aria-label="Profile completion"
                    >
                        <span
                            className="buyer-profile-progress-fill"
                            style={{ width: `${profileCompletionPercent}%` }}
                        />
                    </div>

                    <div className="buyer-profile-completion-bottom">
                        <span>Keep your information up to date</span>
                        <span>{profileCompletionPercent === 100 ? "Completed" : "In progress"}</span>
                    </div>
                </section>

                <div className="buyer-profile-content-heading" data-aos="fade-right">
                    <div>
                        <span>ACCOUNT SETTINGS</span>
                        <h2>Manage your details</h2>
                        <p>Personal information and address details, neatly organised.</p>
                    </div>

                    <div className="buyer-profile-content-heading-decoration">
                        <span /><span /><span />
                    </div>
                </div>

                <div className="buyer-profile-layout">
                    <aside className="buyer-profile-sidebar" data-aos="fade-right" data-aos-delay="100">
                        <div className="buyer-profile-sidebar-heading">
                            <span>YOUR INFORMATION</span>
                            <small>SETTINGS</small>
                        </div>

                        <button
                            type="button"
                            className={activeSection === "personal" ? "active" : ""}
                            onClick={() => scrollToSection("personal")}
                        >
                            <span className="buyer-profile-sidebar-icon">
                                <UserRound size={17} />
                            </span>
                            <span>
                                <strong>Personal Information</strong>
                                <small>Name and contact details</small>
                            </span>
                            <ChevronRight size={15} />
                        </button>

                        <button
                            type="button"
                            className={activeSection === "business" ? "active" : ""}
                            onClick={() => scrollToSection("business")}
                        >
                            <span className="buyer-profile-sidebar-icon">
                                <BriefcaseBusiness size={17} />
                            </span>
                            <span>
                                <strong>Business Details</strong>
                                <small>Your business information</small>
                            </span>
                            <ChevronRight size={15} />
                        </button>

                        <button
                            type="button"
                            className={activeSection === "address" ? "active" : ""}
                            onClick={() => scrollToSection("address")}
                        >
                            <span className="buyer-profile-sidebar-icon address">
                                <MapPin size={17} />
                            </span>
                            <span>
                                <strong>Your Address</strong>
                                <small>Delivery and pickup locations</small>
                            </span>
                            <ChevronRight size={15} />
                        </button>

                        <div className="buyer-profile-sidebar-note">
                            <div><ShieldCheck size={17} /></div>
                            <strong>Your information matters</strong>
                            <p>Keep your contact and address details accurate for a hassle-free experience.</p>
                        </div>
                    </aside>

                    <div className="buyer-profile-main-content">
                        <form onSubmit={handleProfileSave}>
                            <section
                                className="buyer-profile-section-card"
                                id="profile-personal"
                                data-aos="fade-up"
                            >
                                <div className="buyer-profile-section-title">
                                    <div className="buyer-profile-section-title-icon red">
                                        <UserRound size={21} />
                                    </div>

                                    <div>
                                        <span>LET'S GET TO KNOW YOU</span>
                                        <h3>Personal Information</h3>
                                        <p>Your basic details and the best way to reach you.</p>
                                    </div>

                                    <span className="buyer-profile-required-label">REQUIRED</span>
                                </div>

                                <div className="buyer-profile-fields">
                                    <div className="buyer-profile-field">
                                        <label>Full Name <b>*</b></label>
                                        <div className="buyer-profile-input-wrap">
                                            <UserRound size={15} />
                                            <input
                                                type="text"
                                                value={profile.fullName}
                                                onChange={(e) => updateProfileField("fullName", e.target.value)}
                                                placeholder="Enter your full name"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="buyer-profile-field">
                                        <label>Email Address <b>*</b></label>
                                        <div className="buyer-profile-input-wrap">
                                            <Mail size={15} />
                                            <input
                                                type="email"
                                                value={profile.email}
                                                placeholder="you@example.com"
                                                readOnly
                                                disabled
                                            />
                                        </div>
                                    </div>

                                    <div className="buyer-profile-field">
                                        <label>Phone Number <b>*</b></label>
                                        <div className="buyer-profile-input-wrap">
                                            <Phone size={15} />
                                            <input
                                                type="tel"
                                                value={profile.phone}
                                                onChange={(e) => updateProfileField("phone", e.target.value)}
                                                placeholder="Enter phone number"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="buyer-profile-field">
                                        <label>Alternate Phone Number <span>OPTIONAL</span></label>
                                        <div className="buyer-profile-input-wrap">
                                            <Phone size={15} />
                                            <input
                                                type="tel"
                                                value={profile.alternatePhone}
                                                onChange={(e) => updateProfileField("alternatePhone", e.target.value)}
                                                placeholder="Enter alternate number"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <section
                                className="buyer-profile-section-card"
                                id="profile-business"
                                data-aos="fade-left"
                                data-aos-delay="100"
                            >
                                <div className="buyer-profile-section-title">
                                    <div className="buyer-profile-section-title-icon yellow">
                                        <BriefcaseBusiness size={21} />
                                    </div>

                                    <div>
                                        <span>ABOUT YOUR WORK</span>
                                        <h3>Business Details</h3>
                                        <p>Tell us a little about the business you represent.</p>
                                    </div>

                                    <span className="buyer-profile-optional-label">OPTIONAL</span>
                                </div>

                                <div className="buyer-profile-fields">
                                    <div className="buyer-profile-field">
                                        <label>Business Name</label>
                                        <div className="buyer-profile-input-wrap">
                                            <Building2 size={15} />
                                            <input
                                                type="text"
                                                value={profile.businessName}
                                                onChange={(e) => updateProfileField("businessName", e.target.value)}
                                                placeholder="Enter business name"
                                            />
                                        </div>
                                    </div>

                                    <div className="buyer-profile-field">
                                        <label>Business Type</label>
                                        <div className="buyer-profile-input-wrap">
                                            <Store size={15} />
                                            <select
                                                value={profile.businessType}
                                                onChange={(e) => updateProfileField("businessType", e.target.value)}
                                            >
                                                <option value="">Select business type</option>
                                                <option value="Restaurant">Restaurant</option>
                                                <option value="Cafe">Cafe</option>
                                                <option value="Hotel">Hotel</option>
                                                <option value="Grocery Store">Grocery Store</option>
                                                <option value="Retail Store">Retail Store</option>
                                                <option value="Food Processing">Food Processing</option>
                                                <option value="Catering">Catering</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className="buyer-profile-business-tip">
                                    <Sparkles size={16} />
                                    <p>
                                        <strong>A helpful detail</strong>
                                        Adding your business information helps keep your account details organised.
                                    </p>
                                </div>
                            </section>
                        </form>

                        <section
                            className="buyer-profile-section-card buyer-profile-address-section"
                            id="profile-address"
                            data-aos="fade-up"
                            data-aos-delay="100"
                        >
                            <div className="buyer-profile-section-title buyer-profile-address-title">
                                <div className="buyer-profile-section-title-icon blush">
                                    <MapPinned size={21} />
                                </div>

                                <div>
                                    <span>WHERE SHOULD WE DELIVER?</span>
                                    <h3>Your Address</h3>
                                    <p>Manage the locations you use for your orders.</p>
                                </div>

                                <button
                                    type="button"
                                    className="buyer-profile-add-address-btn"
                                    onClick={openAddAddress}
                                >
                                    <Plus size={15} /> Add Address
                                </button>
                            </div>

                            {addressMessage && (
                                <div className="buyer-profile-address-message">
                                    <CheckCircle2 size={15} /> {addressMessage}
                                </div>
                            )}

                            {profile.addresses.length > 0 ? (
                                <div className="buyer-profile-address-list">
                                    {profile.addresses.map((rawAddress, index) => {
                                        const address = normalizeAddress(rawAddress, index);
                                        const AddressIcon = addressIcon(address.addressType);

                                        return (
                                            <article
                                                className={`buyer-profile-address-item ${address.isDefault ? "is-default" : ""}`}
                                                key={address.id}
                                                data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
                                                data-aos-delay={index * 90}
                                            >
                                                <div className="buyer-profile-address-item-head">
                                                    <div className="buyer-profile-address-icon">
                                                        <AddressIcon size={18} />
                                                    </div>

                                                    <div className="buyer-profile-address-type">
                                                        <strong>{address.addressType || "Home"}</strong>
                                                        {address.isDefault && (
                                                            <span><Check size={11} /> DEFAULT</span>
                                                        )}
                                                    </div>

                                                    <div className="buyer-profile-address-actions">
                                                        <button
                                                            type="button"
                                                            title="Edit address"
                                                            onClick={() => openEditAddress(address)}
                                                        >
                                                            <Pencil size={14} />
                                                        </button>

                                                        <button
                                                            type="button"
                                                            title="Delete address"
                                                            onClick={() => handleDeleteAddress(address.id)}
                                                            disabled={saving}
                                                        >
                                                            <Trash2 size={14} />
                                                        </button>
                                                    </div>
                                                </div>

                                                <h4>{address.fullName || profile.fullName || "Saved Address"}</h4>

                                                <p className="buyer-profile-address-text">
                                                    {getAddressText(address) || "Address details not added yet"}
                                                </p>

                                                {address.landmark && (
                                                    <p className="buyer-profile-address-landmark">
                                                        <Navigation size={12} /> Near {address.landmark}
                                                    </p>
                                                )}

                                                <div className="buyer-profile-address-details">
                                                    {address.phone && (
                                                        <span><Phone size={12} /> {address.phone}</span>
                                                    )}
                                                    {address.alternatePhone && (
                                                        <span><Phone size={12} /> {address.alternatePhone}</span>
                                                    )}
                                                </div>

                                                <div className="buyer-profile-address-bottom">
                                                    {address.isDefault ? (
                                                        <span className="buyer-profile-default-status">
                                                            <CheckCircle2 size={13} /> Default delivery address
                                                        </span>
                                                    ) : (
                                                        <button
                                                            type="button"
                                                            className="buyer-profile-make-default"
                                                            onClick={() => handleSetDefault(address.id)}
                                                            disabled={saving}
                                                        >
                                                            Make default <ChevronRight size={13} />
                                                        </button>
                                                    )}
                                                </div>
                                            </article>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="buyer-profile-empty-address" data-aos="zoom-in">
                                    <div className="buyer-profile-empty-icon">
                                        <MapPinned size={28} />
                                    </div>

                                    <span>YOUR DELIVERY DETAILS</span>
                                    <h4>No address added yet</h4>
                                    <p>Add an address to make choosing your delivery location easier at checkout.</p>

                                    <button type="button" onClick={openAddAddress}>
                                        <Plus size={15} /> Add Your Address
                                    </button>
                                </div>
                            )}

                            {isEditingAddress && (
                                <form
                                    className="buyer-profile-address-form"
                                    onSubmit={handleAddressSave}
                                    data-aos="fade-up"
                                >
                                    <div className="buyer-profile-address-form-head">
                                        <div className="buyer-profile-form-icon">
                                            <MapPinned size={19} />
                                        </div>

                                        <div>
                                            <span>ADDRESS DETAILS</span>
                                            <h4>{editingAddressId ? "Edit Address" : "Add New Address"}</h4>
                                            <p>Enter the location details you'd like to save.</p>
                                        </div>

                                        <button
                                            type="button"
                                            className="buyer-profile-close-form"
                                            onClick={closeAddressForm}
                                            aria-label="Close address form"
                                        >
                                            <X size={17} />
                                        </button>
                                    </div>

                                    <div className="buyer-profile-fields">
                                        <div className="buyer-profile-field">
                                            <label>Address Type <b>*</b></label>
                                            <div className="buyer-profile-input-wrap">
                                                <Home size={15} />
                                                <select
                                                    value={addressForm.addressType}
                                                    onChange={(e) => updateAddressField("addressType", e.target.value)}
                                                    required
                                                >
                                                    <option value="Home">Home</option>
                                                    <option value="Office">Office</option>
                                                    <option value="Farm">Farm</option>
                                                    <option value="Other">Other</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="buyer-profile-field">
                                            <label>Full Name <b>*</b></label>
                                            <div className="buyer-profile-input-wrap">
                                                <UserRound size={15} />
                                                <input
                                                    type="text"
                                                    value={addressForm.fullName}
                                                    onChange={(e) => updateAddressField("fullName", e.target.value)}
                                                    placeholder="Name for this address"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="buyer-profile-field">
                                            <label>Phone Number <b>*</b></label>
                                            <div className="buyer-profile-input-wrap">
                                                <Phone size={15} />
                                                <input
                                                    type="tel"
                                                    value={addressForm.phone}
                                                    onChange={(e) => updateAddressField("phone", e.target.value)}
                                                    placeholder="Contact number"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="buyer-profile-field">
                                            <label>Alternate Phone <span>OPTIONAL</span></label>
                                            <div className="buyer-profile-input-wrap">
                                                <Phone size={15} />
                                                <input
                                                    type="tel"
                                                    value={addressForm.alternatePhone}
                                                    onChange={(e) => updateAddressField("alternatePhone", e.target.value)}
                                                    placeholder="Alternate contact number"
                                                />
                                            </div>
                                        </div>

                                        <div className="buyer-profile-field">
                                            <label>House / Building / Shop <b>*</b></label>
                                            <div className="buyer-profile-input-wrap">
                                                <Building2 size={15} />
                                                <input
                                                    type="text"
                                                    value={addressForm.houseNo}
                                                    onChange={(e) => updateAddressField("houseNo", e.target.value)}
                                                    placeholder="House, building or shop"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="buyer-profile-field">
                                            <label>Street / Area <b>*</b></label>
                                            <div className="buyer-profile-input-wrap">
                                                <MapPin size={15} />
                                                <input
                                                    type="text"
                                                    value={addressForm.street}
                                                    onChange={(e) => updateAddressField("street", e.target.value)}
                                                    placeholder="Street or area"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="buyer-profile-field">
                                            <label>Landmark <span>OPTIONAL</span></label>
                                            <div className="buyer-profile-input-wrap">
                                                <LocateFixed size={15} />
                                                <input
                                                    type="text"
                                                    value={addressForm.landmark}
                                                    onChange={(e) => updateAddressField("landmark", e.target.value)}
                                                    placeholder="Nearby landmark"
                                                />
                                            </div>
                                        </div>

                                        <div className="buyer-profile-field">
                                            <label>City <b>*</b></label>
                                            <div className="buyer-profile-input-wrap">
                                                <Building size={15} />
                                                <input
                                                    type="text"
                                                    value={addressForm.city}
                                                    onChange={(e) => updateAddressField("city", e.target.value)}
                                                    placeholder="Enter city"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="buyer-profile-field">
                                            <label>State <b>*</b></label>
                                            <div className="buyer-profile-input-wrap">
                                                <Map size={15} />
                                                <input
                                                    type="text"
                                                    value={addressForm.state}
                                                    onChange={(e) => updateAddressField("state", e.target.value)}
                                                    placeholder="Enter state"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="buyer-profile-field">
                                            <label>PIN Code <b>*</b></label>
                                            <div className="buyer-profile-input-wrap">
                                                <AtSign size={15} />
                                                <input
                                                    type="text"
                                                    inputMode="numeric"
                                                    maxLength={6}
                                                    value={addressForm.pincode}
                                                    onChange={(e) => updateAddressField("pincode", e.target.value)}
                                                    placeholder="Enter PIN code"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="buyer-profile-field">
                                            <label>Country</label>
                                            <div className="buyer-profile-input-wrap">
                                                <MapPinned size={15} />
                                                <input
                                                    type="text"
                                                    value={addressForm.country}
                                                    onChange={(e) => updateAddressField("country", e.target.value)}
                                                    placeholder="Country"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <label className="buyer-profile-default-checkbox">
                                        <input
                                            type="checkbox"
                                            checked={Boolean(addressForm.isDefault)}
                                            onChange={(e) => updateAddressField("isDefault", e.target.checked)}
                                        />
                                        <span className="buyer-profile-checkmark">
                                            <Check size={12} />
                                        </span>
                                        Set as my default address
                                    </label>

                                    <div className="buyer-profile-address-form-actions">
                                        <button
                                            type="button"
                                            className="buyer-profile-cancel-btn"
                                            onClick={closeAddressForm}
                                        >
                                            Cancel
                                        </button>

                                        <button
                                            type="submit"
                                            className="buyer-profile-primary-btn"
                                            disabled={saving}
                                        >
                                            <Save size={15} />
                                            {saving ? "Saving..." : "Save Address"}
                                        </button>
                                    </div>
                                </form>
                            )}
                        </section>

                        <div
                            className="buyer-profile-form-footer buyer-profile-final-save"
                            data-aos="zoom-in-up"
                            data-aos-duration="850"
                        >
                            {savedMessage && (
                                <span className="buyer-profile-success-message">
                                    <CheckCircle2 size={15} /> {savedMessage}
                                </span>
                            )}

                            <button
                                type="button"
                                className="buyer-profile-primary-btn"
                                onClick={handleProfileSave}
                                disabled={saving}
                            >
                                <Save size={15} />
                                {saving ? "Saving..." : "Save Changes"}
                            </button>
                        </div>

                        <div className="buyer-profile-bottom-note" data-aos="fade-up">
                            <div className="buyer-profile-bottom-note-icon">
                                <ShieldCheck size={18} />
                            </div>

                            <p>
                                <strong>Your information stays in your control.</strong>
                                You can edit your personal details and saved addresses whenever you need.
                            </p>

                            <span><Leaf size={14} /> CropCircle</span>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default BuyerProfile;
