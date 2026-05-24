import { useNavigate } from "react-router-dom";
function Card({ title, description, icon, children, className, image,to }) {
  const navigate=useNavigate();
  return (
    <div className={`card ${className || ""}`}
      onClick={() => to && navigate(to)}
    
    >
      
      {icon && <div className="icon">{icon}</div>}

      <h2 className="card-title">{title}</h2>
      <p className="card-desc">{description}</p>

      {children}

      {image &&  (
  <div className="character-wrapper">
    <img src={image} className="card-image" />
    <div className="eyes">
      <div className="eye">
        <div className="pupil"></div>
      </div>
      <div className="eye">
        <div className="pupil"></div>
      </div>
    </div>
  </div>
)}
    </div>
  );
}

export default Card;