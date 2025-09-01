import React from "react";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
const Rating = ({ rating, style, onClick }) => {
  return (
    <div style={style}>
      {[...Array(5)].map((_, i) => (
        <span onClick={() => onClick(i)} key={i}>
          {rating > i ? (
            <AiFillStar fontSize="15px" />
          ) : (
            <AiOutlineStar fontSize="15px" />
          )}
        </span>
      ))}
    </div>
  );
};

export default Rating;
