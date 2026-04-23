import { useState } from "react";

export default function UserProfile() {
  const [userProfile, setUserProfile] = useState({
    name: "David",
    email: "david@example.com",
    address: {
      address: "14115",
      street: "144th",
      city: "Renton",
      country: "United States"
    }
  });

  const [address, setAddress] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");

  const updateAddress = () => {
    setUserProfile(prev => ({
      ...prev,
      address: {
        ...prev.address,
        address,
        street,
        city,
        country
      }
    }));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Profile</h2>

      <input
        placeholder="Address"
        value={address}
        onChange={e => setAddress(e.target.value)}
      />
      <br />

      <input
        placeholder="Street"
        value={street}
        onChange={e => setStreet(e.target.value)}
      />
      <br />

      <input
        placeholder="City"
        value={city}
        onChange={e => setCity(e.target.value)}
      />
      <br />

      <input
        placeholder="Country"
        value={country}
        onChange={e => setCountry(e.target.value)}
      />
      <br />

      <button onClick={updateAddress}>Update Address</button>

      <h3>Current Profile</h3>
      <p>Name: {userProfile.name}</p>
      <p>Email: {userProfile.email}</p>
      <p>Address: {userProfile.address.address}</p>
      <p>Street: {userProfile.address.street}</p>
      <p>City: {userProfile.address.city}</p>
      <p>Country: {userProfile.address.country}</p>
    </div>
  );
}
