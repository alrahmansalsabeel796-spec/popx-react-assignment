function Register() {
  return (
    <div className="screen">
      <h1>Create your PopX account</h1>

      <div className="input-group">
        <label>Full Name*</label>
        <input type="text" placeholder="Enter full name" />
      </div>

      <div className="input-group">
        <label>Phone Number*</label>
        <input type="text" placeholder="Enter phone number" />
      </div>

      <div className="input-group">
        <label>Email Address*</label>
        <input type="email" placeholder="Enter email address" />
      </div>

      <div className="input-group">
        <label>Password*</label>
        <input type="password" placeholder="Enter password" />
      </div>

      <div className="input-group">
        <label>Company Name</label>
        <input type="text" placeholder="Enter company name" />
      </div>

      <button className="create-btn">
        Create Account
      </button>
    </div>
  );
}

export default Register;