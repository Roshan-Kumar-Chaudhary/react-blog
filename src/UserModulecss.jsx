import roshanImage from './assets/roshan.png'; 
import style from'./css/userModule.module.css';



const UserModule=()=>{
    return (
        <div>
            <h1 className={style.heading}>User Profile Card Info</h1>
            <div className={style.card}>
                <img className={style.img} src={roshanImage} alt="" />
                <div className={style.textwrap}>
                    <h4>Roshan Chaudhary</h4>
                    <p>Software Engineer</p>
                </div>
            </div>
        </div>
    )
}

export default UserModule