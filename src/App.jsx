import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import UserDashboard from './Pages/UserDashboard';
import PastDonation from './components/Dashboard/PastDonation';
import ReportDisaster from './components/Dashboard/ReportDisaster';
import DonationOptions from './components/Dashboard/DonationOptions';
import Resources from './components/Dashboard/Resources';
import LiveDisasters from './components/Dashboard/LiveDisasters';
import Footer from './components/Footer';
import Header from './components/Header';
import MyProfile from './components/Dashboard/MyProfile';
import AdminDashboard from './Pages/AdminDashboard';
import DisasterReports from './components/AdminDashboard/DisasterReport';
import PostAlerts from './components/AdminDashboard/PostAlert';
import ManageUsers from './components/AdminDashboard/ManageUser';
import DonationSummary from './components/AdminDashboard/DonationSummary';
import VolunteerRequests from './components/AdminDashboard/VolunteerRequest';
import CurrentActivities from './components/AdminDashboard/CurrentActivites';
import Contactus from './components/Contactus';
import AboutUs from './components/Aboutus';
import Services from './components/Services';
import TotalDonation from './components/AdminDashboard/TotalDonation';
import BloodDonor from './components/AdminDashboard/BloodDonor';
import ReliefMaterial from './components/AdminDashboard/ReliefMaterial';
import UserVolunteerRequest from './components/Dashboard/UserVolunteerRequest';
import DonateMoney from './components/Dashboard/DonateMoney';
import BloodDonationForm from './components/Dashboard/BloodDonationForm';
import SuppliesDonationForm from './components/Dashboard/SuppliesDonationForm';
import Review from './components/Review';
import Gallery from './components/Gallery';
import UserReview from './components/Dashboard/UserReview';


const App = () => {
  return (
    <>

      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/services" element={<Services />} />
          <Route path="/reviews" element={<Review />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/contactus" element={<Contactus />} />
          <Route path="/register" element={<Register />} />
          <Route path="/userdashboard" element={<UserDashboard />} />
          <Route path="/user/resources" element={<Resources />} />
          <Route path="/user/Livedisaster" element={<LiveDisasters />} />
          <Route path="/user/donationoption" element={<DonationOptions />} />
          <Route path="/user/reportdisaster" element={<ReportDisaster />} />
          <Route path="/user/mydonation" element={<PastDonation />} />
          <Route path="/user/userprofile" element={<MyProfile />} />
          <Route path="/user/volunteerrequest" element={<UserVolunteerRequest />} />
          <Route path="/user/review" element={<UserReview />} />



          <Route path="/admindashboard" element={<AdminDashboard />} />
          <Route path="/admin/disasterreports" element={<DisasterReports />} />
          <Route path="/admin/postalerts" element={<PostAlerts />} />
          <Route path="/admin/users" element={<ManageUsers />} />
          <Route path="/admin/donations" element={<DonationSummary />} />
          <Route path="/admin/volunteers" element={<VolunteerRequests />} />
          <Route path="/admin/activities" element={<CurrentActivities />} />
          <Route path="/admin/total-donations" element={<TotalDonation />} />
          <Route path="/admin/blood-donors" element={<BloodDonor />} />
          <Route path="/admin/relief-material" element={<ReliefMaterial />} />
          <Route path="/donate/money" element={<DonateMoney />} />
          <Route path="/donate/blood" element={<BloodDonationForm />} />
          <Route path="/donate/supplies" element={<SuppliesDonationForm />} />

        </Routes>
        <Footer />
      </Router>


    </>
  );
};

export default App;
