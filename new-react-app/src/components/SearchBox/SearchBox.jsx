
import { useDispatch, useSelector } from "react-redux";

import { setFilter } from "../../redux/contactsSlice";
import "./SearchBox.css";

function SearchBox() {
  const dispatch = useDispatch();
  const filter = useSelector((state) => state.filter);

  return (
    <div className="search-box">
      <label htmlFor="search">Find contacts</label>

      <input
        id="search"
        type="text"
        value={filter}
        onChange={(e) => dispatch(setFilter(e.target.value))}
        placeholder="Search by name"
      />
    </div>
  );
}

export default SearchBox;
