
import { useEffect, useMemo, useState } from "react";
import {
    Leaf,
    UserRound,
    Mail,
    Phone,
    MapPin,
    Building2,
    Sprout,
    Ruler,
    CalendarDays,
    Store,
    Pencil,
    Save,
    X,
    Plus,
    Trash2,
    MapPinned,
    ShieldCheck,
    CheckCircle2,
    House,
    ChevronRight,
    BadgeCheck,
    Info,
    Flower2,
    LocateFixed
} from "lucide-react";
import api from "../utils/AxiosConfig";
import "../Styles/Farmers/FarmerProfile.css";

const emptyAddress = {
    id: "",
    label: "Farm",
    addressLine: "",
    landmark: "",
    city: "",
    state: "",
    pincode: "",
    isDefault: true
};

const FarmerProfile = () => {
    const [profile, setProfile] = useState({
        fullName: "",
        email: "",
        phone: "",
        alternatePhone: "",
        dateOfBirth: "",
        gender: "",

        farmName: "",
        businessType: "",
        farmDescription: "",
        yearEstablished: "",
        farmingExperience: "",
        farmSize: "",
        farmSizeUnit: "Acres",
        farmingMethod: "",
        cropsGrown: "",

        website: "",
        farmEmail: "",
        farmPhone: "",

        aboutFarm: "",
        addresses: []
    });

    const [isEditing, setIsEditing] = useState(true);
    const [showAddressForm, setShowAddressForm] = useState(false);
    const [editingAddressId, setEditingAddressId] = useState(null);
    const [addressForm, setAddressForm] = useState(emptyAddress);
    const [saveMessage, setSaveMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        let GetProfile = async () => {
            try {
                let response = await api.get("/farmers/profile");

                if (response.data.success) {
                    let data = response.data.data;

                    setProfile(prev => ({
                        ...prev,
                        ...data,
                        phone: data.mobileNumber || "",
                        addresses: Array.isArray(data.addresses)
                            ? data.addresses
                            : []
                    }));
                }

            } catch (e) {
                console.log(e);
                setErrorMessage(
                    e.response?.data?.message || "Unable to load farmer profile."
                );
            }
        };

        GetProfile();

        if (window.AOS) {
            window.AOS.refresh();
        }
    }, []);

    const completionItems = useMemo(() => [
        Boolean(profile.fullName.trim()),
        Boolean(profile.email.trim()),
        Boolean(profile.phone.trim()),
        Boolean(profile.farmName.trim()),
        Boolean(profile.businessType),
        Boolean(profile.farmingMethod),
        Boolean(profile.farmSize),
        Boolean(profile.cropsGrown.trim()),
        Boolean(profile.addresses?.some(address =>
            address.addressLine?.trim() &&
            address.city?.trim() &&
            address.state?.trim() &&
            address.pincode?.trim()
        ))
    ], [profile]);

    const completedCount = completionItems.filter(Boolean).length;
    const completionPercent = Math.round(
        (completedCount / completionItems.length) * 100
    );

    const updateField = (field, value) => {
        setProfile(prev => ({ ...prev, [field]: value }));
    };

    const saveProfile = async () => {
        try {
            setErrorMessage("");
            setSaveMessage("");

            let updateData = {
                ...profile,
                mobileNumber: profile.phone
            };

            delete updateData.phone;
            delete updateData.email;
            delete updateData._id;
            delete updateData.password;
            delete updateData.farmerId;
            delete updateData.createdAt;
            delete updateData.updatedAt;

            let response = await api.put(
                "/farmers/profile",
                updateData
            );

            if (response.data.success) {
                setSaveMessage("Your farmer profile has been saved successfully.");
                setIsEditing(false);

                setTimeout(() => {
                    setSaveMessage("");
                }, 3000);
            }

        } catch (e) {
            console.log(e);
            setErrorMessage(
                e.response?.data?.message || "Unable to update farmer profile."
            );
        }
    };

    const startEditing = () => {
        setIsEditing(true);
        setSaveMessage("");
        setErrorMessage("");
    };

    const openAddAddress = () => {
        setAddressForm({
            ...emptyAddress,
            id: `address-${Date.now()}`,
            isDefault: profile.addresses.length === 0
        });

        setEditingAddressId(null);
        setShowAddressForm(true);
    };

    const openEditAddress = (address) => {
        setAddressForm({ ...emptyAddress, ...address });
        setEditingAddressId(address.id);
        setShowAddressForm(true);
    };

    const saveAddress = (event) => {
        event.preventDefault();

        if (
            !addressForm.addressLine.trim() ||
            !addressForm.city.trim() ||
            !addressForm.state.trim() ||
            !addressForm.pincode.trim()
        ) return;

        setProfile(prev => {
            let updated = editingAddressId
                ? prev.addresses.map(address =>
                    address.id === editingAddressId ? addressForm : address
                )
                : [...prev.addresses, addressForm];

            if (addressForm.isDefault) {
                updated = updated.map(address => ({
                    ...address,
                    isDefault: address.id === addressForm.id
                }));
            }

            return { ...prev, addresses: updated };
        });

        setShowAddressForm(false);
        setEditingAddressId(null);
    };

    const deleteAddress = (id) => {
        setProfile(prev => {
            const updated = prev.addresses.filter(
                address => address.id !== id
            );

            if (updated.length && !updated.some(address => address.isDefault)) {
                updated[0].isDefault = true;
            }

            return { ...prev, addresses: updated };
        });
    };

    const setDefaultAddress = (id) => {
        setProfile(prev => ({
            ...prev,
            addresses: prev.addresses.map(address => ({
                ...address,
                isDefault: address.id === id
            }))
        }));
    };

    const updateAddressField = (field, value) => {
        setAddressForm(prev => ({ ...prev, [field]: value }));
    };

    const Field = ({
        label,
        name,
        value,
        onChange,
        placeholder,
        type = "text",
        icon: Icon,
        required = false,
        disabled = false,
        options,
        hint,
        full = false
    }) => (
        <div className={`farmer-profile-field ${full ? "farmer-profile-field-full" : ""}`} data-aos="fade-up" data-aos-duration="750">
            <label htmlFor={`farmer-${name}`}>
                {label} {required && <span className="farmer-profile-required">*</span>}
            </label>

            <div className={`farmer-profile-input-wrap ${disabled ? "is-disabled" : ""}`}>
                {Icon && <Icon size={17} className="farmer-profile-input-icon" />}

                {options ? (
                    <select
                        id={`farmer-${name}`}
                        value={value || ""}
                        onChange={onChange}
                        disabled={disabled || !isEditing}
                        required={required}
                    >
                        <option value="">Select {label.toLowerCase()}</option>
                        {options.map(option => (
                            <option key={option} value={option}>{option}</option>
                        ))}
                    </select>
                ) : (
                    <input
                        id={`farmer-${name}`}
                        type={type}
                        value={value || ""}
                        onChange={onChange}
                        placeholder={placeholder || `Enter ${label.toLowerCase()}`}
                        disabled={disabled || !isEditing}
                        required={required}
                    />
                )}
            </div>

            {hint && <small className="farmer-profile-hint">{hint}</small>}
        </div>
    );

    const TextAreaField = ({
        label,
        name,
        value,
        onChange,
        placeholder,
        rows = 4
    }) => (
        <div className="farmer-profile-field farmer-profile-field-full" data-aos="fade-up" data-aos-duration="750">
            <label htmlFor={`farmer-${name}`}>{label}</label>
            <textarea
                id={`farmer-${name}`}
                rows={rows}
                value={value || ""}
                onChange={onChange}
                placeholder={placeholder}
                disabled={!isEditing}
            />
        </div>
    );

    return (
        <main className="farmer-profile-page">
            <div className="farmer-profile-container">

                {/* BUYER-STYLE PROFILE HERO */}
                <header className="farmer-profile-header" data-aos="fade-down">
                    <div className="farmer-profile-header-content">
                        <div className="farmer-profile-breadcrumb">
                            <span>Dashboard</span>
                            <ChevronRight size={14} />
                            <strong>Your Profile</strong>
                        </div>

                        <span className="farmer-profile-eyebrow">
                            <Sprout size={15} /> FARMER ACCOUNT
                        </span>
                        <h1>Welcome to <em>Your Profile</em></h1>
                        <p>Manage your personal details and keep your farm information organised.</p>
                    </div>

                    <div className="farmer-profile-identity-card" data-aos="fade-left" data-aos-delay="180">
                        <div className="farmer-profile-identity-avatar">
                            <UserRound size={25} strokeWidth={2} />
                        </div>
                        <div className="farmer-profile-identity-copy">
                            <span className="farmer-profile-identity-badge"><Sprout size={11} /> FARMER</span>
                            <h2>{profile.fullName || "Your Name"}</h2>
                            <p>{profile.email || "Add your email address"}</p>
                            <small>{profile.farmName || "Your Farm / Business"}</small>
                        </div>
                    </div>
                </header>

                {/* SAVE MESSAGE */}
                {saveMessage && (
                    <div className="farmer-profile-success-message" data-aos="zoom-in">
                        <CheckCircle2 size={19} />
                        {saveMessage}
                    </div>
                )}

                {errorMessage && (
                    <div className="farmer-profile-success-message" data-aos="zoom-in">
                        <Info size={19} />
                        {errorMessage}
                    </div>
                )}

                {/* PROFILE COMPLETION */}
                <section className="farmer-profile-overview" data-aos="zoom-in-up">
                    <div className="farmer-profile-completion">
                        <div className="farmer-profile-completion-top">
                            <div>
                                <span>PROFILE COMPLETION</span>
                                <h3>Complete your profile details</h3>
                            </div>
                            <strong>{completionPercent}%</strong>
                        </div>
                        <div className="farmer-profile-progress-track">
                            <div className="farmer-profile-progress-fill" style={{ width: `${completionPercent}%` }} />
                        </div>
                        <p>
                            {completionPercent === 100
                                ? "Wonderful! Your essential profile details are complete."
                                : `${completedCount} of ${completionItems.length} essential profile details completed.`}
                        </p>
                    </div>
                </section>

                {/* PROFILE SECTION INTRO + ACTIONS */}
                <div className="farmer-profile-intro" data-aos="fade-right">
                    <div>
                        <span className="farmer-profile-intro-eyebrow">ACCOUNT SETTINGS</span>
                        <h2>Manage your details</h2>
                        <p>Personal information and farm details, neatly organised.</p>
                    </div>
                    {!isEditing && (
                        <button className="farmer-profile-primary-btn" onClick={startEditing}>
                            <Pencil size={17} /> Edit Profile
                        </button>
                    )}
                </div>

                {/* PROFILE CONTENT */}
                <div className="farmer-profile-layout">

                    {/* SIDEBAR */}
                    <aside className="farmer-profile-sidebar" data-aos="fade-right">
                        <div className="farmer-profile-sidebar-card">
                            <span className="farmer-profile-sidebar-label">PROFILE SECTIONS</span>
                            <a href="#farmer-personal" className="active">
                                <UserRound size={17} /> Personal Information
                            </a>
                            <a href="#farmer-business">
                                <Building2 size={17} /> Farm & Business
                            </a>
                            <a href="#farmer-farming">
                                <Sprout size={17} /> Farming Details
                            </a>
                            <a href="#farmer-addresses">
                                <MapPin size={17} /> Farm Location
                            </a>
                        </div>

                        <div className="farmer-profile-sidebar-tip" data-aos="flip-up" data-aos-delay="100">
                            <div className="farmer-profile-tip-icon"><ShieldCheck size={21} /></div>
                            <h4>Keep your profile updated</h4>
                            <p>Accurate farm information helps Buyers understand your business and contact you easily.</p>
                        </div>
                    </aside>

                    {/* MAIN FORM */}
                    <div className="farmer-profile-main">

                        {/* PERSONAL INFORMATION */}
                        <section className="farmer-profile-section" id="farmer-personal" data-aos="fade-left">
                            <div className="farmer-profile-section-heading">
                                <div>
                                    <h3>Personal Information</h3>
                                    <p>Your basic details and contact information</p>
                                </div>
                            </div>

                            <div className="farmer-profile-form-grid" data-aos="fade-up" data-aos-duration="800">
                                <Field label="Full Name" name="fullName" value={profile.fullName}
                                    onChange={e => updateField("fullName", e.target.value)}
                                    icon={UserRound} required />

                                <Field label="Email Address" name="email" value={profile.email}
                                    onChange={e => updateField("email", e.target.value)}
                                    icon={Mail} type="email" required disabled />

                                <Field label="Mobile Number" name="phone" value={profile.phone}
                                    onChange={e => updateField("phone", e.target.value)}
                                    icon={Phone} type="tel" required />

                                <Field label="Alternate Mobile Number" name="alternatePhone" value={profile.alternatePhone}
                                    onChange={e => updateField("alternatePhone", e.target.value)}
                                    icon={Phone} type="tel" />

                                <Field label="Date of Birth" name="dateOfBirth" value={profile.dateOfBirth}
                                    onChange={e => updateField("dateOfBirth", e.target.value)}
                                    icon={CalendarDays} type="date" />

                                <Field label="Gender" name="gender" value={profile.gender}
                                    onChange={e => updateField("gender", e.target.value)}
                                    icon={UserRound} options={["Male", "Female", "Prefer not to say", "Other"]} />
                            </div>
                        </section>

                        {/* FARM AND BUSINESS DETAILS */}
                        <section className="farmer-profile-section" id="farmer-business" data-aos="flip-up" data-aos-delay="80">
                            <div className="farmer-profile-section-heading">
                                <div>
                                    <h3>Farm & Business Details</h3>
                                    <p>Information about your farm or agricultural business</p>
                                </div>
                            </div>

                            <div className="farmer-profile-form-grid" data-aos="fade-up" data-aos-duration="800">
                                <Field label="Farm / Business Name" name="farmName" value={profile.farmName}
                                    onChange={e => updateField("farmName", e.target.value)}
                                    icon={Store} required />

                                <Field label="Business Type" name="businessType" value={profile.businessType}
                                    onChange={e => updateField("businessType", e.target.value)}
                                    icon={Building2} required
                                    options={["Individual Farmer", "Family-Owned Farm", "Agricultural Business", "Farmer Producer Organization (FPO)", "Cooperative", "Other"]} />

                                <Field label="Year Established" name="yearEstablished" value={profile.yearEstablished}
                                    onChange={e => updateField("yearEstablished", e.target.value)}
                                    icon={CalendarDays} placeholder="e.g. 2018" />

                                <Field label="Farm Contact Number" name="farmPhone" value={profile.farmPhone}
                                    onChange={e => updateField("farmPhone", e.target.value)}
                                    icon={Phone} type="tel" />

                                <Field label="Farm Email Address" name="farmEmail" value={profile.farmEmail}
                                    onChange={e => updateField("farmEmail", e.target.value)}
                                    icon={Mail} type="email" />

                                <Field label="Website / Social Link" name="website" value={profile.website}
                                    onChange={e => updateField("website", e.target.value)}
                                    icon={Info} placeholder="https://..." />

                                <TextAreaField
                                    label="About Your Farm"
                                    name="aboutFarm"
                                    value={profile.aboutFarm}
                                    onChange={e => updateField("aboutFarm", e.target.value)}
                                    placeholder="Tell Buyers about your farm, what makes it special and how you grow your produce..."
                                />
                            </div>
                        </section>

                        {/* FARMING DETAILS */}
                        <section className="farmer-profile-section" id="farmer-farming" data-aos="zoom-in-right" data-aos-delay="120">
                            <div className="farmer-profile-section-heading">
                                <div>
                                    <h3>Farming Details</h3>
                                    <p>Share your farming experience and cultivation practices</p>
                                </div>
                            </div>

                            <div className="farmer-profile-form-grid" data-aos="fade-up" data-aos-duration="800">
                                <Field label="Farming Experience" name="farmingExperience" value={profile.farmingExperience}
                                    onChange={e => updateField("farmingExperience", e.target.value)}
                                    icon={CalendarDays}
                                    options={["Less than 1 year", "1–3 years", "4–7 years", "8–15 years", "More than 15 years"]} />

                                <Field label="Farming Method" name="farmingMethod" value={profile.farmingMethod}
                                    onChange={e => updateField("farmingMethod", e.target.value)}
                                    icon={Leaf} required
                                    options={["Traditional Farming", "Organic Farming", "Natural Farming", "Conventional Farming", "Hydroponic Farming", "Mixed Farming", "Other"]} />

                                <div className="farmer-profile-field">
                                    <label>Farm Size</label>
                                    <div className="farmer-profile-combined-input">
                                        <div className="farmer-profile-input-wrap">
                                            <Ruler size={17} className="farmer-profile-input-icon" />
                                            <input
                                                type="number"
                                                min="0"
                                                placeholder="e.g. 5"
                                                value={profile.farmSize}
                                                onChange={e => updateField("farmSize", e.target.value)}
                                                disabled={!isEditing}
                                            />
                                        </div>
                                        <select
                                            value={profile.farmSizeUnit}
                                            onChange={e => updateField("farmSizeUnit", e.target.value)}
                                            disabled={!isEditing}
                                        >
                                            <option>Acres</option>
                                            <option>Hectares</option>
                                            <option>Bigha</option>
                                            <option>Guntha</option>
                                        </select>
                                    </div>
                                </div>

                                <Field label="Main Crops / Produce Grown" name="cropsGrown" value={profile.cropsGrown}
                                    onChange={e => updateField("cropsGrown", e.target.value)}
                                    icon={Flower2} placeholder="e.g. Wheat, Tomato, Mango"
                                    hint="Separate multiple crops with commas." />
                            </div>

                            <div className="farmer-profile-info-strip" data-aos="flip-up" data-aos-duration="750">
                                <Info size={17} />
                                <span>You can list individual produce items and their availability separately from your profile.</span>
                            </div>
                        </section>

                        {/* FARM LOCATION */}
                        <section className="farmer-profile-section" id="farmer-addresses" data-aos="fade-right" data-aos-delay="160">
                            <div className="farmer-profile-section-heading">
                                <div>
                                    <h3>Farm Location & Addresses</h3>
                                    <p>Add the location where your farm or business operates</p>
                                </div>
                            </div>

                            <div className="farmer-profile-address-list">
                                {profile.addresses.map((address, index) => (
                                    <article className="farmer-profile-address-card" key={address.id} data-aos="zoom-in" data-aos-delay={index * 70}>
                                        <div className="farmer-profile-address-icon">
                                            <House size={21} />
                                        </div>
                                        <div className="farmer-profile-address-content">
                                            <div className="farmer-profile-address-title">
                                                <h4>{address.label || "Farm Address"}</h4>
                                                {address.isDefault && <span className="farmer-profile-default-tag"><BadgeCheck size={13} /> Default</span>}
                                            </div>
                                            <p>{address.addressLine}</p>
                                            {address.landmark && <p>{address.landmark}</p>}
                                            <span>{[address.city, address.state, address.pincode].filter(Boolean).join(", ")}</span>
                                            {!address.isDefault && isEditing && (
                                                <button className="farmer-profile-set-default" onClick={() => setDefaultAddress(address.id)}>
                                                    Set as default address
                                                </button>
                                            )}
                                        </div>
                                        {isEditing && (
                                            <div className="farmer-profile-address-actions">
                                                <button aria-label="Edit address" onClick={() => openEditAddress(address)}><Pencil size={16} /></button>
                                                <button aria-label="Delete address" onClick={() => deleteAddress(address.id)}><Trash2 size={16} /></button>
                                            </div>
                                        )}
                                    </article>
                                ))}
                            </div>

                            {isEditing && (
                                <button className="farmer-profile-add-address" onClick={openAddAddress}>
                                    <Plus size={17} /> Add Farm Address
                                </button>
                            )}

                            {showAddressForm && (
                                <form className="farmer-profile-address-form" onSubmit={saveAddress} data-aos="flip-up">
                                    <div className="farmer-profile-address-form-heading">
                                        <div>
                                            <h4>{editingAddressId ? "Edit Farm Address" : "Add Farm Address"}</h4>
                                            <p>Enter the complete location details</p>
                                        </div>
                                        <button type="button" onClick={() => setShowAddressForm(false)} aria-label="Close address form">
                                            <X size={19} />
                                        </button>
                                    </div>

                                    <div className="farmer-profile-form-grid" data-aos="fade-up" data-aos-duration="800">
                                        <Field label="Address Label" name="addressLabel" value={addressForm.label}
                                            onChange={e => updateAddressField("label", e.target.value)}
                                            icon={House} />

                                        <Field label="Address Line" name="addressLine" value={addressForm.addressLine}
                                            onChange={e => updateAddressField("addressLine", e.target.value)}
                                            icon={MapPin} required />

                                        <Field label="Landmark" name="landmark" value={addressForm.landmark}
                                            onChange={e => updateAddressField("landmark", e.target.value)}
                                            icon={LocateFixed} />

                                        <Field label="City / Village" name="addressCity" value={addressForm.city}
                                            onChange={e => updateAddressField("city", e.target.value)}
                                            icon={Building2} required />

                                        <Field label="State" name="addressState" value={addressForm.state}
                                            onChange={e => updateAddressField("state", e.target.value)}
                                            icon={MapPinned} required />

                                        <Field label="Pincode" name="addressPincode" value={addressForm.pincode}
                                            onChange={e => updateAddressField("pincode", e.target.value)}
                                            icon={MapPin} required />
                                    </div>

                                    <label className="farmer-profile-default-checkbox">
                                        <input
                                            type="checkbox"
                                            checked={addressForm.isDefault}
                                            onChange={e => updateAddressField("isDefault", e.target.checked)}
                                        />
                                        Set as my default farm address
                                    </label>

                                    <div className="farmer-profile-address-form-actions">
                                        <button type="button" className="farmer-profile-secondary-btn" onClick={() => setShowAddressForm(false)}>Cancel</button>
                                        <button type="submit" className="farmer-profile-primary-btn"><Save size={16} /> Save Address</button>
                                    </div>
                                </form>
                            )}
                        </section>

                        {/* BOTTOM ACTIONS */}
                        {isEditing && (
                            <div className="farmer-profile-bottom-actions farmer-profile-final-save" data-aos="zoom-in-up" data-aos-duration="850">
                                {saveMessage && (
                                    <span className="farmer-profile-success-message">
                                        <CheckCircle2 size={15} /> {saveMessage}
                                    </span>
                                )}
                                <button type="button" className="farmer-profile-primary-btn" onClick={saveProfile}>
                                    <Save size={17} /> Save Changes
                                </button>
                            </div>
                        )}

                    </div>
                </div>

                <footer className="farmer-profile-footer-note" data-aos="fade-up">
                    <Sprout size={17} />
                    <span>A complete farm profile helps Buyers discover and connect with your farm.</span>
                </footer>
            </div>
        </main>
    );
};

export default FarmerProfile;
