const SideBar = ({ setSearchParams }) => {
  return (
    <div className="p-2">
      <div className="flex flex-col gap-2">
        <h2>Sort By:</h2>
        <button
          onClick={() => {
            setSearchParams({ sortBy: "price-asc" });
          }}
          className="p-2 rounded hover:bg-blue-600 text-gray-800 bg-blue-500 cursor-pointer"
        >
          Price(low to high)
        </button>
        <button
          onClick={() => {
            setSearchParams({ sortBy: "price-desc" });
          }}
          className="p-2 rounded hover:bg-blue-600 text-gray-800 bg-blue-500 cursor-pointer"
        >
          Price(high to low)
        </button>
        <button
          onClick={() => {
            setSearchParams({ sortBy: "rating-asc" });
          }}
          className="p-2 rounded hover:bg-blue-600 text-gray-800 bg-blue-500 cursor-pointer"
        >
          Rating(low to high)
        </button>
        <button
          onClick={() => {
            setSearchParams({ sortBy: "rating-desc" });
          }}
          className="p-2 rounded hover:bg-blue-600 text-gray-800 bg-blue-500 cursor-pointer"
        >
          Rating(high to low)
        </button>
      </div>
    </div>
  );
};

export default SideBar;
