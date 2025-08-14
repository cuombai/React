import profilePic from './assets/curtis.jpg';//.

function Card(){
    return(
        <div className="card">
            <img src={profilePic} alt= "Profile picture"></img>
            <h2>Curtis</h2>
            <p>Web Developer</p>
        </div>
    );
}

export default Card;
