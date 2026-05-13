import { Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

const Job = ({ data }) => {
  console.log(data);
  const favourites = useSelector((storeRedux) => {
    return storeRedux.favourites.content;
  });
  const isFavourites = favourites.some((job) => {
    return job._id === data._id;
  });
  const dispatch = useDispatch();
  return (
    <Row
      className="mx-0 mt-3 p-3"
      style={{ border: "1px solid #00000033", borderRadius: 4 }}
    >
      <Col xs={3}>
        <Link to={`/${data.company_name}`}>{data.company_name}</Link>
      </Col>
      <Col xs={6}>
        <a href={data.url} target="_blank" rel="noreferrer">
          {data.title}
        </a>
      </Col>
      <Col xs={3}>
        <Button
          variant={`${isFavourites ? "info" : "dark"}`}
          className="me-2"
          onClick={() => {
            if (data.state !== favourites) {
              dispatch({ type: "ADD_TO_FAVOURITES", payload: data });
            } else {
              dispatch({ type: "REMOVE_FROM_FAVOURITES", payload: data._id });
            }
          }}
        >
          <i className="bi bi-check-circle"></i>
        </Button>
      </Col>
    </Row>
  );
};

export default Job;
