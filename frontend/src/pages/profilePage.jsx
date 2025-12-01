import  { useEffect, useState } from "react";
import { useAuthContext } from "../context/authContext";
import axios from "axios";
import {toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const backendURL='http://localhost:3000'

const ProfilePage = () => {
  const { user } = useAuthContext()
  const [loading,setLoading]=useState(false)
  const [error, setError] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState("https://img.freepik.com/premium-photo/profile-icon-white-background_941097-162014.jpg?w=996");
  const [formData, setFormData] = useState({name: "",email: "",phone: "",address: ""});


  useEffect(() => {
    const getUserDetails = async () => {
        try {
            setLoading(true);
            setError(null)

            //as this is private call
            const config={
                headers:{
                    Authorization:`Bearer ${user.token}`
                }
            }

            const userDetails = await axios.get(`${backendURL}/api/user/profile`,config);
            if(!userDetails){
                setError("User not Found!..")
            }

            setFormData({
                name: userDetails.data.name || "",
                email: userDetails.data.email || "",
                phone: userDetails.data.phoneNo || "",
                address: userDetails.data.address || "",
            });
        }catch(err){
            console.log(` Got error while fetching your details ${err}`)
            setError('error while fetching your details');
        }finally{
            setLoading(false)
        }
    }
        
    if(user){
        getUserDetails();
    }
    
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status" />Loading...
      </div>
    );
  }

  if (error) {
    return <div className="text-center text-danger mt-5">Error: {error}</div>;
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setAvatarPreview(URL.createObjectURL(file));
  };

  //updating the user data -call update endpoint
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {

        console.log("Updated user:" ,formData)
        //call update api here
        const updateUserProfile = async () => {
            try {
                setLoading(true);
                setError(null)

                //as this is private call
                const config={
                    headers:{
                        Authorization:`Bearer ${user.token}`
                    }
                }

                const updatedUserDetails = await axios.put(`${backendURL}/api/user/update-profile`,formData, config);
                if(!updatedUserDetails){
                    setError("User not updated!..")
                } 

                setFormData({
                    name: updatedUserDetails.name || "",
                    email: updatedUserDetails.email || "",
                    phone: updatedUserDetails.phoneNo || "",
                    address: updatedUserDetails.address || "",
                });
                console.log("user after updating the profile",updatedUserDetails)
            }catch(err){
                console.log(` Got error while updating your profile ${err}`)
                setError('error while updating your profile');
            }finally{
                setLoading(false)
            }
        }
            
        if(user){
            updateUserProfile();
        }

      toast.success("Profile updated successfully!");
    } catch (err) {
      toast.error(err || "Failed to update profile");
    }
  };

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container py-4">
        <h1 className="fw-bold mb-4">Profile Settings</h1>
        <div className="card shadow-sm border-0 p-4">
          <form onSubmit={handleSubmit}>
            <div className="row g-4">
              {/* Profile Image */}
              <div className="col-md-4 d-flex flex-column align-items-center align-items-md-start">
                <div className="position-relative">
                  <img
                    src={avatarPreview}
                    alt="User Avatar"
                    className="rounded-circle shadow"
                    style={{ width: "150px", height: "150px", objectFit: "cover" }}
                  />
                  <label
                    className="position-absolute bottom-0 end-0 bg-primary text-white p-2 rounded-circle shadow-sm"
                    style={{ cursor: "pointer" }}
                  >
                    <i className="bi bi-camera-fill"></i>
                    <input
                      type="file"
                      className="d-none"
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                  </label>
                </div>
                <p className="text-muted small mt-3 text-center text-md-start">
                  Click the camera to upload a new photo (Max 2MB)
                </p>
              </div>

              {/* Profile Info Form */}
              <div className="col-md-8">
                <div className="mb-3">
                  <label className="form-label fw-semibold" htmlFor="name">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="form-control shadow-sm"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={formData.name}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold" htmlFor="email">
                    Email 
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-control shadow-sm bg-light"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={formData.email}
                    required
                    disabled
                  />
                </div>


                <div className="mb-3">
                  <label className="form-label fw-semibold" htmlFor="phone">
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="text"
                    className="form-control shadow-sm"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={formData.phone}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold" htmlFor="address">
                    Address
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    className="form-control shadow-sm"
                    rows="2"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder={formData.address}
                  />
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="d-flex justify-content-end border-top pt-3 mt-3">
              <button
                type="submit"
                className="btn btn-primary fw-semibold px-4 shadow-sm"
                disabled={loading}
              >
                {loading ? "Updating..." : "Update Profile"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
