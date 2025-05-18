import profile from "../../assets/topbar/Male User.svg"
const Profile =()=>{

    return(
        <div>
            <div className="img">
                <img src={profile} width={"70px"} height={"70px"} alt={"profile-image"}/>
            </div>
         <div className="profile-name">
             <h2>عبدالقادر</h2>
            </div>
        </div>
    );
}