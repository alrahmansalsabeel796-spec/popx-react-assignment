function Profile() {
  return (
    <div className="screen">
      <h2>Account Settings</h2>

      <div className="profile-card">
        <img
          src="https://via.placeholder.com/80"
          alt="profile"
          className="profile-img"
        />

        <div>
          <h3>Marry Doe</h3>
          <p>marrydoe@gmail.com</p>
        </div>
      </div>

      <p className="profile-text">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
        Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
        Dolore Magna Aliquyam Erat, Sed Diam.
      </p>
    </div>
  );
}

export default Profile;