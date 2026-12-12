<div className="form-card hidden">
  <h2 className="section-title">Yangi foydalanuvchi qo‘shish</h2>
  <form className="user-form">
    <div className="form-group">
      <label htmlFor="name">Ism</label>
      <input type="text" id="name" name="name" placeholder="Masalan: Azizbek" />
    </div>

    <div className="form-group">
      <label htmlFor="lastname">Familiya</label>
      <input
        type="text"
        id="lastname"
        name="lastname"
        placeholder="Masalan: Karimov"
      />
    </div>

    <div className="form-group">
      <label htmlFor="job">Kasbi</label>
      <input
        type="text"
        id="job"
        name="job"
        placeholder="Masalan: Frontend Developer"
      />
    </div>

    <div className="form-group">
      <label htmlFor="age">Yoshi</label>
      <input type="number" id="age" name="age" placeholder="24" />
    </div>

    <div className="form-group">
      <label htmlFor="role">Roli</label>
      <select id="role" name="role" defaultValue="user">
        <option value="user">user</option>
        <option value="moderator">moderator</option>
        <option value="admin">admin</option>
      </select>
    </div>

    <div className="form-group">
      <label htmlFor="image">Rasm URL</label>
      <input
        type="url"
        id="image"
        name="image"
        placeholder="https://randomuser.me/api/portraits/men/11.jpg"
      />
    </div>

    <div className="form-group full-width">
      <label htmlFor="address">Manzili</label>
      <input
        type="text"
        id="address"
        name="address"
        placeholder="Farg‘ona shahri, Mustaqillik ko‘chasi, 45-uy"
      />
    </div>

    <div className="form-actions full-width">
      <button type="submit" className="btn btn-add">
        + Qo‘shish
      </button>
    </div>
  </form>
</div>;
