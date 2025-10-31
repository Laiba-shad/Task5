import React from "react";
import type { listType } from "../Types/listType";

interface listsProps {
  list1: listType;
}
const SingleList = ({ list1 }: listsProps) => {
  return (
    <div>
      <p>{list1.listContent}</p>
    </div>
  );
};

export default SingleList;
