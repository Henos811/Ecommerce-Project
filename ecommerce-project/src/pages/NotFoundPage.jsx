import Header from "../components/Header";
import "./NotFoundPage.css"
const NotFoundPage = ({cart}) => {
  return (
    <>
      <Header cart={cart}/>
      <div className="not-found-container">
        <h1>404</h1>
        <h3>Page not found</h3>
      </div>
    </>
  );
};

export default NotFoundPage;
