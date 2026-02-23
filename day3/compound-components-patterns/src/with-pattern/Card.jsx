const Card = ({ children }) => {
  return <div className="border-2 border-white max-w-2xl">{children}</div>;
};

function CardHeader({ children }) {
  return <div className="border-2 border-blue-500">{children}</div>;
}

function CardBody({ children }) {
  return <div className="border-2 border-green-600">{children}</div>;
}

function CardFooter({ children }) {
  return <div className="border-2 border-black">{children}</div>;
}

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;

export default Card;
