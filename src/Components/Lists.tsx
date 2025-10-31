import React from "react";
import SingleList from "./SingleList";
import type { categoryType } from "../Types/listType";

type listsProps = {
 categories: categoryType[]
}
const Lists = ({categories}: listsProps) => {
  return (
   <div className="p-4 flex gap-6 bg-gray-300">
      {categories.map((category, i) => (
        <div key={i}>
          <h2 className="font-bold text-lg mb-2">{category.title}</h2>
          <div className="grid gap-2">
            {category.items.map((item, j) => (
              <SingleList key={j} list1={item} />
            ))}
          </div>
        </div>
      ))}
    </div>

  );
};

export default Lists;
