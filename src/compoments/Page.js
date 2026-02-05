import React, { Component } from "react";


class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Abdallah Miled",
        bio: "Etudiant passionné par le développement web",
        imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8g0Z8jL-nYJMzaObAjHHByE57V4o3jlHGSw&s",
        profession: "Développeur React"
      },
      show: false,
      timer: 0
    };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({ timer: prevState.timer + 1 }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState({ show: !this.state.show });
  };

  render() {
    const { person, show, timer } = this.state;
    return (
      <div className="app-container">
        <button className="toggle-btn" onClick={this.toggleShow}>
          {show ? "Cacher Profil" : "Afficher Profil"}
        </button>

        {show && (
          <div className="profile-card">
            <img src={person.imgSrc} alt="profil" className="profile-img" />
            <h2>{person.fullName}</h2>
            <p>{person.bio}</p>
            <p><b>Profession:</b> {person.profession}</p>
          </div>
        )}

        <div className="timer">
          Temps écoulé depuis le montage: {timer} secondes
        </div>
      </div>
    );
  }
}

export default App;
