import { Container, Row, Col, Button } from "react-bootstrap";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";

const Favourites = function () {
  const dispatch = useDispatch();
  const favourites = useSelector((tuttiPreferiti) => {
    return tuttiPreferiti.favourites.content;
  });
  return (
    <Container>
      <Row>
        <Col xs={10} className="mx-auto my-3">
          <h1 className="display-1">Favourites</h1>
        </Col>
        <Col xs={10} className="text-left">
          {favourites.map((job) => {
            return (
              <ul key={job._id}>
                <li className="list-unstyled ">
                  <h6 className="text-dark">
                    <a href="#" className="text-info">
                      {job.company_name}
                    </a>
                    : {job.category}
                  </h6>
                  <Button
                    variant="info"
                    onClick={() => {
                      dispatch({
                        type: "REMOVE_FROM_FAVOURITES",
                        payload: job._id,
                      });
                    }}
                  >
                    <i className="bi bi-trash3"></i>
                  </Button>
                </li>
              </ul>
            );
          })}
        </Col>
      </Row>
    </Container>
  );
};
export default Favourites;
